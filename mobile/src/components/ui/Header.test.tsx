import React from 'react'
import { render, waitFor } from '@/src/test-utils'
import Header from './Header'

jest.mock('@clerk/expo', () => ({
	useUser: () => ({
		user: {
			firstName: 'José',
			imageUrl: 'https://fakeurl.com/avatar.png',
		},
	}),
}))

jest.mock('expo-router', () => ({
	useRouter: () => ({ push: jest.fn() }),
}))

jest.mock('expo-image', () => ({ Image: 'Image' }))

jest.mock('react-native-safe-area-context', () => ({
	useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}))

jest.mock('expo-location', () => ({
	requestForegroundPermissionsAsync: jest
		.fn()
		.mockResolvedValue({ status: 'granted' }),
	getCurrentPositionAsync: jest.fn().mockResolvedValue({
		coords: { latitude: 1, longitude: 2 },
	}),
	reverseGeocodeAsync: jest
		.fn()
		.mockResolvedValue([{ city: 'Luanda', isoCountryCode: 'AO' }]),
}))

describe('Header', () => {
	it('deve renderizar o nome do usuário e a localização', async () => {
		const { getByText } = await render(<Header />)
		await waitFor(() => {
			expect(getByText('Olá, José')).toBeTruthy()
			expect(getByText('Luanda, AO')).toBeTruthy()
		})
	})
})
