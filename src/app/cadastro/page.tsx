'use client'
import { useState, useEffect } from 'react'
import styles from '@/app/page.module.css'
import style from '../../components/widget/style.module.sass'
import Link from 'next/link'

interface Casal {
	id: number
	marido: string
	esposa: string
}

export default function Cadastro() {
	const [marido, setMarido] = useState<string>('')
	const [esposa, setEsposa] = useState<string>('')

	const [casais, setCasais] = useState<Casal[]>(() => {
		if (typeof window !== 'undefined') {
			try {
				const dadosSalvos = localStorage.getItem('casais')
				return dadosSalvos ? JSON.parse(dadosSalvos) : []
			} catch (err) {
				console.error('Erro ao ler localStorage:', err)
				return []
			}
		}
		return []
	})

	useEffect(() => {
		if (typeof window !== 'undefined') {
			localStorage.setItem('casais', JSON.stringify(casais))
		}
	}, [casais])

	const handleAddCasal = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault()
		if (!marido.trim() || !esposa.trim()) return

		const novoCasal: Casal = { id: Date.now(), marido, esposa }
		setCasais((prev) => [...prev, novoCasal])

		setMarido('')
		setEsposa('')
	}

	const handleRemover = (id: number) => {
		setCasais((prev) => prev.filter((c) => c.id !== id))
	}

	return (
		<div className={styles.page}>
			<main className={styles.main}>
				<h1>Cadastro de Casais 💕</h1>

				<form onSubmit={handleAddCasal}>
					<div className={style.formGroup}>
						<input
							type='text'
							placeholder='Nome do Marido'
							value={marido}
							onChange={(e) => setMarido(e.target.value)}
							className={styles.input}
						/>
						<input
							type='text'
							placeholder='Nome da Esposa'
							value={esposa}
							onChange={(e) => setEsposa(e.target.value)}
							className={styles.input}
						/>
					</div>
					<button type='submit' className={styles.btn}>
						Cadastrar
					</button>
				</form>

				<div>
					<h2>Casais cadastrados:</h2>
					{casais.length === 0 ? (
						<p>Nenhum casal ainda...</p>
					) : (
						<ul>
							{casais.map((c) => (
								<li key={c.id}>
									<div className={style.formGroup}>
										<span>
											{c.marido} ❤️ {c.esposa}
										</span>
										<button
											className={styles.btnRemover}
											type='button'
											onClick={() => handleRemover(c.id)}
										>
											Remover
										</button>
									</div>
								</li>
							))}
						</ul>
					)}
				</div>

				<Link href='/' className={styles.btn}>
					Home
				</Link>
			</main>
		</div>
	)
}
