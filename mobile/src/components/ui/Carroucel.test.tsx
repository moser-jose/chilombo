import React from 'react'
import { fireEvent, render, screen } from '@/src/test-utils'
import { StyleSheet } from 'react-native'
import Carroucel from './Carroucel'

const dotWidths = () =>
	screen
		.getByTestId('pagination')
		.children.map(dot => StyleSheet.flatten((dot as any).props.style).width)

describe('Carroucel', () => {
	it('mostra os banners com descrição acessível', async () => {
		await render(<Carroucel />)
		expect(screen.getByTestId('carousel-component')).toBeTruthy()
		expect(screen.getByLabelText(/25% de desconto/)).toBeTruthy()
	})

	it('marca o banner visível na paginação depois do gesto', async () => {
		await render(<Carroucel />)
		expect(dotWidths()).toEqual([16, 6])

		const carousel = screen.getByTestId('carousel')
		await fireEvent(carousel, 'momentumScrollEnd', {
			nativeEvent: {
				contentOffset: { x: carousel.props.snapToInterval, y: 0 },
			},
		})
		expect(dotWidths()).toEqual([6, 16])
	})
})
