package datastore

import (
	"fmt"
	"os"
	"time"

	_ "github.com/mattn/go-sqlite3"
	"xorm.io/xorm"

	"github.com/mayswind/ezbookkeeping/pkg/settings"
)

// DataStoreContainer contains all data storages
type DataStoreContainer struct {
	UserStore     *DataStore
	TokenStore    *DataStore
	UserDataStore *DataStore
}

// Initialize a data storage container singleton instance
var (
	Container = &DataStoreContainer{}
)

// InitializeDataStore initializes data storage according to the config
func InitializeDataStore(config *settings.Config) error {
	database, err := initializeDatabase(config.DatabaseConfig)

	if err != nil {
		return err
	}

	setDatabaseLogger(database, config)

	Container.UserStore, err = NewDataStore(database)

	if err != nil {
		return err
	}

	Container.TokenStore, err = NewDataStore(database)

	if err != nil {
		return err
	}

	Container.UserDataStore, err = NewDataStore(database)

	if err != nil {
		return err
	}

	return nil
}

func initializeDatabase(dbConfig *settings.DatabaseConfig) (*XOrmDatabase, error) {
	if _, err := os.Stat(dbConfig.DatabasePath); err != nil {
		file, err := os.Create(dbConfig.DatabasePath)

		if err != nil {
			return nil, err
		}

		defer file.Close()
	}

	connStr := getSqlite3ConnectionString(dbConfig)
	engineGroup, err := xorm.NewEngineGroup(settings.Sqlite3DbType, []string{connStr}, xorm.RoundRobinPolicy())

	if err != nil {
		return nil, err
	}

	engineGroup.SetMaxIdleConns(int(dbConfig.MaxIdleConnection))
	engineGroup.SetMaxOpenConns(int(dbConfig.MaxOpenConnection))
	engineGroup.SetConnMaxLifetime(time.Duration(dbConfig.ConnectionMaxLifeTime) * time.Second)

	return &XOrmDatabase{
		engineGroup: engineGroup,
	}, nil
}

func setDatabaseLogger(database *XOrmDatabase, config *settings.Config) {
	if config.EnableQueryLog {
		database.engineGroup.SetLogger(NewXOrmLoggerAdapter(config.EnableQueryLog, config.LogLevel))
		database.engineGroup.ShowSQL(true)
	}
}

func getSqlite3ConnectionString(dbConfig *settings.DatabaseConfig) string {
	return fmt.Sprintf("file:%s?cache=shared&mode=rwc", dbConfig.DatabasePath)
}
