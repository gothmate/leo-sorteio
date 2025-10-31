import Link from "next/link";
import styles from "./page.module.css"


export default function Home() {

  function handleClick() {

  }

  return (
		<div className={styles.page}>
			<main className={styles.main}>
        <div className={styles.options}>
          <Link className={styles.btn} href="/cadastro">Cadastrar Casal</Link>
          <Link className={styles.btn} href="/sorteio">Sorteio</Link>
        </div>
			</main>
		</div>
	);
}
