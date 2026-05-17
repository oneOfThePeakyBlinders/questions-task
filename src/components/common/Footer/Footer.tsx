import {
    Send,
} from 'lucide-react';
import styles from './Footer.module.scss';

export function Footer () {
    return (
        <footer className={styles.footer}>
            <div className={styles.inner}>
                <div className={styles.top}>
                    <span className={styles.logo}>Yeahub</span>
                    <p className={styles.tagline}>Выбери, каким будет IT завтра, вместе с нами</p>
                    <p className={styles.description}>
                        YeaHub — это полностью открытый проект, призванный объединить и улучшить IT-сферу.
                        Наш исходный код доступен для просмотра на GitHub. Дизайн проекта также открыт для ознакомления в Figma.
                    </p>
                </div>

                <div className={styles.bottom}>
                    <div className={styles.bottomLeft}>
                        <span className={styles.copy}>© 2024 YeaHub</span>
                        <a href="#" className={styles.link}>Документы</a>
                    </div>
                    <div className={styles.bottomRight}>
                        <span className={styles.socialText}>Ищите нас и в других соцсетях @yeahub_it</span>
                        <div className={styles.icons}>
                            <a href="#" className={styles.icon} aria-label="Figma">Figma</a>
                            <a href="#" className={styles.icon} aria-label="Telegram"><Send size={20} /></a>
                            <a href="#" className={styles.icon} aria-label="Youtube">Youtube</a>
                            <a href="#" className={styles.icon} aria-label="TikTok">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.75a4.85 4.85 0 01-1.01-.06z"/>
                                </svg>
                            </a>
                            <a href="#" className={styles.icon} aria-label="GitHub">Github</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}