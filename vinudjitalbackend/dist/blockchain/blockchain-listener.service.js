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
var BlockchainListenerService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.BlockchainListenerService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const ethers_1 = require("ethers");
const notifications_service_1 = require("../notifications/notifications.service");
const USDT_ADDRESS = '0xdAC17F958D2ee523a2206206994597C13D831ec7';
const ERC20_ABI = [
    'event Transfer(address indexed from, address indexed to, uint256 value)',
];
let BlockchainListenerService = BlockchainListenerService_1 = class BlockchainListenerService {
    config;
    notifications;
    logger = new common_1.Logger(BlockchainListenerService_1.name);
    constructor(config, notifications) {
        this.config = config;
        this.notifications = notifications;
    }
    async onModuleInit() {
        const rpcUrl = this.config.get('ETH_RPC_URL');
        if (!rpcUrl) {
            this.logger.warn('ETH_RPC_URL ayarlı değil; blockchain dinleyici devre dışı');
            return;
        }
        const provider = new ethers_1.ethers.JsonRpcProvider(rpcUrl);
        const usdt = new ethers_1.ethers.Contract(USDT_ADDRESS, ERC20_ABI, provider);
        const threshold = Number(this.config.get('USDT_THRESHOLD') ?? '100000');
        const decimals = 6n;
        const topic = this.config.get('USDT_TOPIC') ?? 'usdt-large-transfers';
        usdt.on('Transfer', async (from, to, value, event) => {
            try {
                const human = Number(value) / 10 ** Number(decimals);
                if (human >= threshold) {
                    const txHash = event.log?.transactionHash ?? event.transactionHash ?? '';
                    const title = 'Büyük USDT Transferi';
                    const body = `${from} -> ${to}: ${human.toLocaleString()} USDT`;
                    await this.notifications.send(topic, title, body, {
                        from,
                        to,
                        amount: String(human),
                        txHash,
                    });
                    this.logger.log(`Büyük transfer bildirildi: ${body} (${txHash})`);
                }
            }
            catch (e) {
                this.logger.error('Transfer olayı işlenirken hata oluştu', e);
            }
        });
        this.logger.log('USDT Transfer eventleri dinleniyor');
    }
};
exports.BlockchainListenerService = BlockchainListenerService;
exports.BlockchainListenerService = BlockchainListenerService = BlockchainListenerService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService,
        notifications_service_1.NotificationService])
], BlockchainListenerService);
//# sourceMappingURL=blockchain-listener.service.js.map