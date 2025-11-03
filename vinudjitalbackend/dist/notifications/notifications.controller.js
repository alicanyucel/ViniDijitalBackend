"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var NotificationsController_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationsController = void 0;
const common_1 = require("@nestjs/common");
const notifications_service_1 = require("./notifications.service");
let NotificationsController = class NotificationsController {
    static { NotificationsController_1 = this; }
    notifications;
    logger = new common_1.Logger(NotificationsController_1.name);
    static sentNotifications = [];
    constructor(notifications) {
        this.notifications = notifications;
    }
    async subscribe(body) {
        const topic = body.topic || 'usdt-large-transfers';
        this.logger.log(`Abonelik isteği alındı. Konu: ${topic}, Token kısaltma: ${body.token?.slice(0, 8)}...`);
        await this.notifications.subscribe(body.token, topic);
        return { ok: true, topic };
    }
    async test(body) {
        const topic = body?.topic || 'usdt-large-transfers';
        const title = body?.title || 'Test Bildirimi';
        const message = body?.body || 'Merhaba! Bu bir test bildirimidir.';
        const data = body?.data || { kind: 'test' };
        await this.notifications.send(topic, title, message, data);
        NotificationsController_1.sentNotifications.push({ topic, title, body: message, data, date: new Date().toISOString() });
        return { ok: true, topic };
    }
    async sendToToken(body) {
        const title = body?.title || 'Token Test';
        const message = body?.body || 'Bu bildirim direkt tokena gönderildi';
        const data = body?.data || { kind: 'direct' };
        await this.notifications.sendToToken(body.token, title, message, data);
        NotificationsController_1.sentNotifications.push({ topic: 'direct', title, body: message, data, date: new Date().toISOString() });
        return { ok: true };
    }
    getNotifications() {
        return { notifications: NotificationsController_1.sentNotifications.slice(-50).reverse() };
    }
};
exports.NotificationsController = NotificationsController;
__decorate([
    (0, common_1.Post)('subscribe'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], NotificationsController.prototype, "subscribe", null);
__decorate([
    (0, common_1.Post)('test'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], NotificationsController.prototype, "test", null);
__decorate([
    (0, common_1.Post)('send-to-token'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], NotificationsController.prototype, "sendToToken", null);
__decorate([
    (0, common_1.Post)('list'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], NotificationsController.prototype, "getNotifications", null);
exports.NotificationsController = NotificationsController = NotificationsController_1 = __decorate([
    (0, common_1.Controller)('notifications'),
    __metadata("design:paramtypes", [notifications_service_1.NotificationService])
], NotificationsController);
//# sourceMappingURL=notifications.controller.js.map