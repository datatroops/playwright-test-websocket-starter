export enum LogLevel {
    ERROR = 0,
    WARN = 1,
    INFO = 2,
    DEBUG = 3
}

export class Logger {
    private level: LogLevel;
    private prefix: string;

    constructor(prefix: string = 'DataTroops POC', level: LogLevel = LogLevel.INFO) {
        this.prefix = prefix;
        this.level = level;
    }

    error(message: string, error?: Error | unknown) {
        if (this.level >= LogLevel.ERROR) {
            console.error(`❌ [${this.prefix}] ${message}`);
            if (error) {
                console.error(error);
            }
        }
    }

    warn(message: string) {
        if (this.level >= LogLevel.WARN) {
            console.warn(`⚠️  [${this.prefix}] ${message}`);
        }
    }

    info(message: string) {
        if (this.level >= LogLevel.INFO) {
            console.log(`ℹ️  [${this.prefix}] ${message}`);
        }
    }

    success(message: string) {
        if (this.level >= LogLevel.INFO) {
            console.log(`✅ [${this.prefix}] ${message}`);
        }
    }

    debug(message: string, data?: any) {
        if (this.level >= LogLevel.DEBUG) {
            console.log(`🔍 [${this.prefix}] ${message}`);
            if (data) {
                console.log(JSON.stringify(data, null, 2));
            }
        }
    }

    banner(title: string) {
        console.log('\n╔════════════════════════════════════════════════════════════╗');
        console.log(`║  ${title.padEnd(58)}║`);
        console.log('╚════════════════════════════════════════════════════════════╝\n');
    }
}
