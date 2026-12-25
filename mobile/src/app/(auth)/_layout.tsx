import { Stack } from 'expo-router'
import { useTheme } from '@/src/hooks/useTheme'
import { View } from '@/src/components/Themed'
export default function AuthLayout() {
	const { theme } = useTheme()

	const headerOptions = {
		headerShown: true,
		headerTitleStyle: { fontFamily: theme.fonts.semibold.fontFamily },
		headerShadowVisible: true,
		headerTransparent: false,
		headerBackground: () => (
			<View
				style={{
					backgroundColor: theme.colors.backgroundHeader,
					height: '100%',
					width: '100%',
					borderBottomWidth: 0.5,
					borderBottomColor: theme.colors.border,
				}}
			/>
		),
		headerBackVisible: false,
	}

	return (
		<Stack>
			<Stack.Screen name="index" options={headerOptions} />
			<Stack.Screen name="sign-up" options={headerOptions} />
			<Stack.Screen name="reset-password" options={headerOptions} />
			<Stack.Screen name="reset-password-confirm" options={headerOptions} />
		</Stack>
	)
}
