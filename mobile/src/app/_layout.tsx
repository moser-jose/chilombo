import { Ionicons } from '@expo/vector-icons'
import { TouchableOpacity } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { useFonts } from 'expo-font'
import { router, Stack, ThemeProvider } from 'expo-router'
import * as SplashScreen from 'expo-splash-screen'
import { StatusBar } from 'expo-status-bar'
import { useEffect } from 'react'
import 'react-native-reanimated'
import { ClerkProvider, useAuth } from '@clerk/expo'
import { tokenCache } from '@clerk/expo/token-cache'
import {
	Poppins_300Light,
	Poppins_400Regular,
	Poppins_500Medium,
	Poppins_600SemiBold,
	Poppins_700Bold,
} from '@expo-google-fonts/poppins'
import { useTheme } from '@/src/hooks/useTheme'

const clerkPublicKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!

if (!clerkPublicKey) {
	throw new Error('Missing Publishable ClerkKey')
}

export { ErrorBoundary } from 'expo-router'

SplashScreen.setOptions({
	duration: 400,
	fade: true,
})
SplashScreen.preventAutoHideAsync()

export default function RootLayout() {
	const [loaded, error] = useFonts({
		PoppinsLight: Poppins_300Light,
		PoppinsRegular: Poppins_400Regular,
		PoppinsMedium: Poppins_500Medium,
		PoppinsSemiBold: Poppins_600SemiBold,
		PoppinsBold: Poppins_700Bold,
	})

	useEffect(() => {
		if (error) throw error
	}, [error])

	if (!loaded) {
		return null
	}

	return (
		<ClerkProvider publishableKey={clerkPublicKey} tokenCache={tokenCache}>
			<RootLayoutNav />
		</ClerkProvider>
	)
}

function RootLayoutNav() {
	const { isLoaded, isSignedIn } = useAuth()
	const { theme } = useTheme()

	// O splash só sai quando se sabe se há sessão, para não piscar um ecrã vazio.
	useEffect(() => {
		if (isLoaded) SplashScreen.hideAsync()
	}, [isLoaded])

	if (!isLoaded) return null

	const modalOptions = {
		headerShown: true,
		presentation: 'modal',
		headerStyle: { backgroundColor: theme.colors.background },
		headerTitleStyle: { fontFamily: theme.fonts.semibold.fontFamily },
		headerLeft: () => (
			<TouchableOpacity
				onPress={() => router.back()}
				accessibilityRole="button"
				accessibilityLabel="Fechar"
				style={{ padding: 6 }}
			>
				<Ionicons name="close" size={24} color={theme.colors.text} />
			</TouchableOpacity>
		),
	} as const

	return (
		<GestureHandlerRootView style={{ flex: 1 }}>
			<ThemeProvider value={theme}>
				<StatusBar style={theme.dark ? 'light' : 'dark'} />
				<Stack screenOptions={{ headerShown: false }}>
					<Stack.Protected guard={!!isSignedIn} redirectTo="(auth)">
						<Stack.Screen name="(main)" />
						<Stack.Screen name="(user)" />
						<Stack.Screen name="(checkout)" />
						<Stack.Screen name="(services)/service-details" />
						<Stack.Screen name="(services)/completed-service-details" />
						<Stack.Screen
							name="(modals)/search"
							options={{ ...modalOptions, title: 'Pesquisar serviço' }}
						/>
						<Stack.Screen
							name="(modals)/edit-profile"
							options={{ ...modalOptions, title: 'Editar Perfil' }}
						/>
						<Stack.Screen
							name="(modals)/address-add"
							options={{ ...modalOptions, title: 'Adicionar Endereço' }}
						/>
						<Stack.Screen
							name="(modals)/address-edit"
							options={{ ...modalOptions, title: 'Editar Endereço' }}
						/>
					</Stack.Protected>
					<Stack.Protected guard={!isSignedIn} redirectTo="(main)">
						<Stack.Screen name="(auth)" />
					</Stack.Protected>
				</Stack>
			</ThemeProvider>
		</GestureHandlerRootView>
	)
}
