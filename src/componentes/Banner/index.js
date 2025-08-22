import styles from './Banner.module.css';
import circuloColorido from 'assets/circulo_colorido.png';
import minhaFoto from 'assets/minhafoto.png';

function Banner() {
    return(
        <div className={styles.banner}>
            <div className={styles.apresentacao}>
                <h1 className={styles.titulo}>
                    Olá, Mundo!
                </h1>
                <p className={styles.paragrafo}>
                    Boas vindas ao meu portifólio! Aqui você encontrará alguns dos meus projetos mais recentes e 
                    interessantes. Sinta-se à vontade para explorar e conhecer mais sobre o meu trabalho. Estou 
                    sempre aberto a novas oportunidades e colaborações. Vamos criar algo incrível juntos!
                </p>

            </div>

                <div className={styles.imagens}>
                    <img className={styles.circuloColorido} src={circuloColorido} aria-hidden={true} />
                    <img className={styles.minhaFoto} src={minhaFoto} alt="foto do miguelzao o original" />
                </div>
        </div>
    )
}

export default Banner;