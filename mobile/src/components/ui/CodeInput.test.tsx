import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react-native'
import CodeInput from './CodeInput'

describe('CodeInput', () => {
	it('keeps only the first 6 digits of pasted text', async () => {
		const onChangeText = jest.fn()
		await render(<CodeInput value="" onChangeText={onChangeText} />)
		await fireEvent.changeText(screen.getByTestId('code-input'), '12 34-5678')
		expect(onChangeText).toHaveBeenCalledWith('123456')
	})

	it('shows one digit per box', async () => {
		await render(<CodeInput value="42" onChangeText={jest.fn()} />)
		expect(screen.getByText('4')).toBeTruthy()
		expect(screen.getByText('2')).toBeTruthy()
	})
})
