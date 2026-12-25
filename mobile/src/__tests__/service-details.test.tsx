import React from 'react'
import { fireEvent, render, screen } from '@/src/test-utils'
import ServiceDetailsScreen from '@/src/app/(services)/service-details'
import { services } from '@/src/constants/services'
import { useCheckoutStore } from '@/src/store/store'

jest.mock('expo-router', () => ({
	router: { push: jest.fn(), back: jest.fn() },
	useLocalSearchParams: () => ({ id: '1' }),
}))
jest.mock('react-native-safe-area-context', () => ({
	useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}))

const { plan } = services[0]

describe('ServiceDetailsScreen', () => {
	it.each([
		[plan.diario.title, 1],
		[plan.mensal.title, 0.8],
	])('leva o preço do período "%s" para o checkout', async (period, factor) => {
		await render(<ServiceDetailsScreen />)
		await fireEvent.press(screen.getByText(period))
		await fireEvent.press(screen.getAllByText('Começar Agora')[0])

		expect(useCheckoutStore.getState().plan).toMatchObject({
			period,
			price: plan.diario.subplan[0].price * factor,
		})
	})
})
