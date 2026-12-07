import { isEnableDebug } from './settings.ts';

function logDebug(msg: string, obj?: unknown): void {
    if (isEnableDebug()) {
        if (obj) {
            console.debug('[记账不烧心 Debug] ' + msg, obj);
        } else {
            console.debug('[记账不烧心 Debug] ' + msg);
        }
    }
}

function logInfo(msg: string, obj?: unknown): void {
    if (obj) {
        console.info('[记账不烧心 Info] ' + msg, obj);
    } else {
        console.info('[记账不烧心 Info] ' + msg);
    }
}

function logWarn(msg: string, obj?: unknown): void {
    if (obj) {
        console.warn('[记账不烧心 Warn] ' + msg, obj);
    } else {
        console.warn('[记账不烧心 Warn] ' + msg);
    }
}

function logError(msg: string, obj?: unknown): void {
    if (obj) {
        console.error('[记账不烧心 Error] ' + msg, obj);
    } else {
        console.error('[记账不烧心 Error] ' + msg);
    }
}

export default {
    debug: logDebug,
    info: logInfo,
    warn: logWarn,
    error: logError
};
