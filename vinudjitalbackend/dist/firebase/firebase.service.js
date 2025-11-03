"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var FirebaseService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.FirebaseService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const admin = __importStar(require("firebase-admin"));
const fs = __importStar(require("fs"));
let FirebaseService = FirebaseService_1 = class FirebaseService {
    config;
    logger = new common_1.Logger(FirebaseService_1.name);
    constructor(config) {
        this.config = config;
        this.init();
    }
    init() {
        if (admin.apps.length > 0)
            return;
        let path = this.config.get('FIREBASE_SERVICE_ACCOUNT_PATH');
        const json = this.config.get('FIREBASE_SERVICE_ACCOUNT_JSON');
        let credential;
        try {
            if (json) {
                const obj = JSON.parse(json);
                credential = admin.credential.cert(obj);
            }
            else {
                const candidates = [
                    path,
                    'serviceAccountKey.json',
                    './serviceAccountKey.json',
                    `${process.cwd()}/serviceAccountKey.json`,
                ].filter(Boolean);
                for (const p of candidates) {
                    try {
                        if (p && fs.existsSync(p)) {
                            const content = fs.readFileSync(p, 'utf8');
                            const obj = JSON.parse(content);
                            credential = admin.credential.cert(obj);
                            path = p;
                            break;
                        }
                    }
                    catch { }
                }
            }
        }
        catch (e) {
            this.logger.error('Firebase servis hesabı ayrıştırma/başlatma hatası', e);
        }
        admin.initializeApp({
            credential: credential ?? admin.credential.applicationDefault(),
        });
        if (credential) {
            this.logger.log(`Firebase Admin başlatıldı (service account ile${path ? ' - ' + path : ''})`);
        }
        else {
            this.logger.warn('Firebase Admin applicationDefault ile başlatıldı. GOOGLE_APPLICATION_CREDENTIALS veya .env ayarlayın.');
        }
    }
    async subscribeToTopic(token, topic) {
        try {
            await admin.messaging().subscribeToTopic([token], topic);
            this.logger.log(`Token konuya abone edildi: ${topic}`);
        }
        catch (e) {
            this.logger.error('Konuya abonelik sırasında hata oluştu', e);
            throw e;
        }
    }
    async sendToTopic(topic, title, body, data) {
        try {
            await admin.messaging().send({
                topic,
                notification: { title, body },
                data,
            });
            this.logger.log(`Bildirim gönderildi: ${topic} - ${title}`);
        }
        catch (e) {
            this.logger.error('Bildirim gönderimi sırasında hata oluştu', e);
            throw e;
        }
    }
    async sendToToken(token, title, body, data) {
        try {
            await admin.messaging().send({
                token,
                notification: { title, body },
                data,
            });
            this.logger.log(`Tek cihaza bildirim gönderildi: ${title}`);
        }
        catch (e) {
            this.logger.error('Tek cihaza bildirim gönderiminde hata oluştu', e);
            throw e;
        }
    }
};
exports.FirebaseService = FirebaseService;
exports.FirebaseService = FirebaseService = FirebaseService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], FirebaseService);
//# sourceMappingURL=firebase.service.js.map