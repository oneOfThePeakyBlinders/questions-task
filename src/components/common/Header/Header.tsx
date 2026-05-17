import { useState } from 'react';
import styles from './Header.module.scss';
import logo from '../../../assets/icons/logo.svg';
import {Menu, X} from 'lucide-react';
import {ROUTES} from "../../../constants/routes.ts";
import {Link} from "react-router-dom";

function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <div className={styles.logo_nav}>
                    {/* Логотип + название */}
                    <Link to={ROUTES.HOME} className={styles.logo}>
                        <img src={logo} alt="Yeahub" />
                        <span className={styles.logo_text}>Yeahub</span>
                    </Link>

                    {/* Навигация для десктопа */}
                    <nav className={styles.nav}>
                        <Link to={ROUTES.QUESTIONS}>База вопросов</Link>
                        <a href="#">Тренажёр</a>
                        <a href="#">Материалы</a>
                        <a href="#">Навыки (hh)</a>
                    </nav>
                </div>

                {/* Кнопки авторизации для десктопа */}
                <div className={styles.auth}>
                    <button className={styles.login}>Вход</button>
                    <button className={styles.register}>Регистрация</button>
                </div>

                {/* Бургер для мобильных */}
                <button
                    className={styles.burger}
                    onClick={toggleMenu}
                    aria-label="Открыть меню"
                >
                    {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Мобильное меню */}
            {isMenuOpen && (
                <div className={styles.mobileMenu}>
                    <nav>
                        <Link to={ROUTES.QUESTIONS} onClick={() => setIsMenuOpen(false)}>
                            База вопросов
                        </Link>
                        <a href="#">Тренажёр</a>
                        <a href="#">Материалы</a>
                        <a href="#">Навыки (hh)</a>
                    </nav>
                    <div className={styles.mobileAuth}>
                        <button className={styles.login}>Вход</button>
                        <button className={styles.register}>Регистрация</button>
                    </div>
                </div>
            )}
        </header>
    );
}

export default Header;