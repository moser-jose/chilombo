export interface SubPlan {
	id: number
	title: string
	price: number
	type: string
	description: string
	activities: string[]
}

// Plano escolhido no detalhe do serviço, já com o preço do período selecionado.
export interface SelectedPlan extends SubPlan {
	period: string
}
