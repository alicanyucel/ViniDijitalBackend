import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ethers } from 'ethers';
import { NotificationService } from '../notifications/notifications.service';

const USDT_ADDRESS = '0xdAC17F958D2ee523a2206206994597C13D831ec7';
const ERC20_ABI = [
  'event Transfer(address indexed from, address indexed to, uint256 value)',
];

@Injectable()
export class BlockchainListenerService implements OnModuleInit {
  private readonly logger = new Logger(BlockchainListenerService.name);

  constructor(
    private readonly config: ConfigService,
    private readonly notifications: NotificationService,
  ) {}

  async onModuleInit() {
    const rpcUrl = this.config.get<string>('ETH_RPC_URL');
    if (!rpcUrl) {
      this.logger.warn('ETH_RPC_URL ayarlı değil; blockchain dinleyici devre dışı');
      return;
    }

    const provider = new ethers.JsonRpcProvider(rpcUrl);
    const usdt = new ethers.Contract(USDT_ADDRESS, ERC20_ABI, provider);

    const threshold = Number(this.config.get<string>('USDT_THRESHOLD') ?? '100000');
    const decimals = 6n;
    const topic = this.config.get<string>('USDT_TOPIC') ?? 'usdt-large-transfers';

    usdt.on('Transfer', async (from: string, to: string, value: bigint, event: any) => {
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
      } catch (e) {
        this.logger.error('Transfer olayı işlenirken hata oluştu', e as Error);
      }
    });

    this.logger.log('USDT Transfer eventleri dinleniyor');
  }
}
