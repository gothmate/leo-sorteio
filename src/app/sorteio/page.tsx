'use client';
import { useState, useEffect } from 'react'
import styles from "@/app/page.module.css"
import Link from 'next/link';

interface Casal {
	id: number;
	marido: string;
	esposa: string;
}

export default function Sorteio() {
	const [casais, setCasais] = useState<Casal[]>([]);
	const [sorteado, setSorteado] = useState<Casal | null>(null);

  useEffect(() => {
    const carregar = () => {
      const dadosSalvos = localStorage.getItem('casais');
      if (dadosSalvos) {
        const parsed: Casal[] = JSON.parse(dadosSalvos);
        requestAnimationFrame(() => setCasais(parsed));
      }
    };

    carregar();
  }, []);

	const handleSortear = () => {
		if (casais.length === 0) {
			setSorteado(null);
			return;
		}

		const randomIndex = Math.floor(Math.random() * casais.length);
		setSorteado(casais[randomIndex]);
	};

	return (
		<div className={styles.page}>
			<main className={styles.main}>
				<h1 className='text-2xl font-bold mb-4 text-center'>
					🎲 Sorteio de Casais
				</h1>

				<button onClick={handleSortear} className={styles.btn}>
					Sortear Casal
				</button>

				<div className='mt-6 text-center'>
					{sorteado ? (
						<div>
							<h2>Casal sorteado 💕</h2>
							<p>
								<strong>{sorteado.marido}</strong> ❤️{' '}
								<strong>{sorteado.esposa}</strong>
							</p>
						</div>
					) : (
						<p>
							{casais.length === 0
								? 'Nenhum casal cadastrado ainda...'
								: 'Clique em "Sortear Casal" para começar!'}
						</p>
					)}
				</div>
				<Link href='/' className={styles.btn}>
					Home
				</Link>
			</main>
		</div>
	);
}
