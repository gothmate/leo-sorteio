import style from "./style.module.sass"

export default function Widget() {
  return (
		<div>
			<h1>Leo Sorteio</h1>
			<form action='submit'>
				<div className={style.form}>
					<div className={style.formGroup}>
						<input
							className={style.input}
							type='text'
							name='marido'
							placeholder='Nome do marido'
						/>
						<input
							className={style.input}
							type='text'
							name='esposa'
							placeholder='Nome da esposa'
						/>
					</div>
					<div className={style.formGroup}>
						<button className={style.btn} name='casal'>
							Adicionar
						</button>
						<button className={style.btn} name='casal'>
							Adicionar e Continuar
						</button>
					</div>
				</div>
			</form>
		</div>
	);
}