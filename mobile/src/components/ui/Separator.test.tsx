import { render, fireEvent } from '@/src/test-utils'
import { Separator } from './Separator'

describe('Separator', () => {
	it('should render correctly', async () => {
		const { getByText } = await render(<Separator text="test" />)
		expect(getByText('test')).toBeTruthy()
	})

	it('should call onPress when pressed', async () => {
		const onPress = jest.fn()
		const { getByText } = await render(
			<Separator text="test" onPress={onPress} more={true} />,
		)
		const verMaisButton = getByText('Ver mais')
		await fireEvent.press(verMaisButton)
		expect(onPress).toHaveBeenCalled()
	})

	it('should not render TouchableOpacity when more is false', async () => {
		const onPress = jest.fn()
		const { queryByText } = await render(
			<Separator text="test" onPress={onPress} more={false} />,
		)
		expect(queryByText('Ver mais')).toBeNull()
	})
})
