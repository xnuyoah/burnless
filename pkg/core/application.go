package core

import "fmt"

// ApplicationName represents the application name.
// Kept ASCII-safe because it is used in HTTP headers (User-Agent, X-Title),
// the MCP server name and token user-agent records.
const ApplicationName = "Burnless"

// Version, CommitHash and BuildTime are set at build
var (
	Version    string
	CommitHash string
	BuildTime  string
)

func GetOutgoingUserAgent() string {
	if Version == "" {
		return ApplicationName
	}

	return fmt.Sprintf("%s/%s", ApplicationName, Version)
}
