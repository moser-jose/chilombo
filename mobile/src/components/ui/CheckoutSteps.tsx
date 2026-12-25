import { Fragment } from 'react'
import { StyleSheet, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import StatusCheckout from './StatusCheckout'
import { useTheme } from '@/src/hooks/useTheme'
import { Theme } from '@/src/types/theme'

const STEPS = ['Endereço', 'Resumo', 'Pagamento']

export default function CheckoutSteps({ current }: { current: 1 | 2 | 3 }) {
	const { theme } = useTheme()
	const styles = makeStyles(theme)
	return (
		<View
			style={styles.container}
			accessible
			accessibilityLabel={`Passo ${current} de ${STEPS.length}: ${STEPS[current - 1]}`}
		>
			{STEPS.map((step, index) => {
				const number = index + 1
				const textStyle =
					number === current
						? styles.current
						: number < current
							? styles.done
							: styles.pending
				return (
					<Fragment key={step}>
						{index > 0 && (
							<Ionicons
								name="chevron-forward-outline"
								size={16}
								color={theme.colors.muted}
							/>
						)}
						<StatusCheckout
							status={step}
							number={number}
							styleText={textStyle}
							styleNumber={textStyle}
						/>
					</Fragment>
				)
			})}
		</View>
	)
}

const makeStyles = (theme: Theme) =>
	StyleSheet.create({
		container: {
			backgroundColor: theme.colors.card,
			borderRadius: 12,
			paddingHorizontal: 12,
			paddingVertical: 16,
			borderWidth: 1,
			borderColor: theme.colors.border,
			flexDirection: 'row',
			justifyContent: 'space-between',
			alignItems: 'center',
			marginBottom: 20,
		},
		current: {
			color: theme.colors.primary,
			fontFamily: theme.fonts.semibold.fontFamily,
		},
		done: { color: theme.colors.text },
		pending: { color: theme.colors.muted },
	})
