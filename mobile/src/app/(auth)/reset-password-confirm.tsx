import { Ionicons } from '@expo/vector-icons'
import { useState } from 'react'
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native'
import { isClerkAPIResponseError, useClerk } from '@clerk/expo'
import { Text, TouchableOpacity, TextInput } from '@/src/components/Themed'
import CodeInput from '@/src/components/ui/CodeInput'
import { FontSize } from '@/src/constants/FontSize'
import { useTheme } from '@/src/hooks/useTheme'
import { Theme } from '@/src/types/theme'
import { router, Stack } from 'expo-router'
import { ClerkAPIError } from '@clerk/expo/types'

export default function ResetPasswordConfirm() {
	const { client, setActive } = useClerk()
	const [errors, setErrors] = useState<ClerkAPIError[]>([])
	const [password, setPassword] = useState('')
	const [passwordConfirm, setPasswordConfirm] = useState('')
	const { theme } = useTheme()
	const styles = makeStyles(theme as Theme)

	const [code, setCode] = useState('')

	const [isLoading, setIsLoading] = useState(false)
	// Os erros da password aparecem no próprio campo; os restantes (ex.: código errado) aqui.
	const codeError = errors.find(error => error.meta?.paramName !== 'password')

	const handleReset = async () => {
		setErrors([])
		setIsLoading(true)
		try {
			if (password !== passwordConfirm) {
				setErrors([
					{
						code: 'password_mismatch',
						message: 'As passwords não coincidem',
						meta: {
							paramName: 'password',
						},
					},
				])
				return
			}
			const attempt = await client.signIn.attemptFirstFactor({
				strategy: 'reset_password_email_code',
				code,
				password: password,
			})
			if (attempt.status !== 'complete') {
				setErrors([
					{
						code: 'reset_incomplete',
						message: 'Não foi possível concluir. Peça um novo código.',
					},
				])
				return
			}
			await setActive({ session: attempt.createdSessionId })
			router.replace('/(main)')
		} catch (err: unknown) {
			if (isClerkAPIResponseError(err)) setErrors(err.errors)
		} finally {
			setIsLoading(false)
		}
	}

	return (
		<>
			<Stack.Screen
				options={{
					headerShown: true,
					title: 'Recuperar Password',
					headerLeft: () => (
						<Pressable onPress={() => router.back()}>
							<Ionicons
								name="chevron-back"
								size={24}
								color={theme.colors.textHeader}
							/>
						</Pressable>
					),
				}}
			/>
			<View style={{ padding: 16 }}>
				<Text style={styles.headerText}>Insira a nova password</Text>

				<TextInput
					type="password"
					label="Password"
					placeholder="Insira a nova password"
					icon="lock-closed-outline"
					value={password}
					onChangeText={setPassword}
					errors={errors}
					style={{ marginBottom: 20 }}
				/>

				<TextInput
					type="password"
					label="Confirmar Password"
					placeholder="Confirmar Password"
					icon="lock-closed-outline"
					value={passwordConfirm}
					onChangeText={setPasswordConfirm}
					errors={errors}
				/>
				<Text style={{ marginVertical: 20 }}>
					Insira o código de verificação
				</Text>
				<CodeInput value={code} onChangeText={setCode} />
				{codeError && (
					<Text style={styles.errorText}>
						{codeError.longMessage ?? codeError.message}
					</Text>
				)}

				<TouchableOpacity style={styles.button} onPress={handleReset}>
					<Text style={styles.buttonText}>Confirmar</Text>
				</TouchableOpacity>
			</View>

			{isLoading && (
				<View
					style={{
						position: 'absolute',
						top: 0,
						left: 0,
						right: 0,
						bottom: 0,
						backgroundColor: 'rgba(0, 0, 0, 0.17)',
						justifyContent: 'center',
						alignItems: 'center',
					}}
				>
					<ActivityIndicator size="small" color={theme.colors.primary} />
				</View>
			)}
		</>
	)
}

const makeStyles = (theme: Theme) =>
	StyleSheet.create({
		container: {
			flex: 1,
			alignItems: 'center',
			justifyContent: 'center',
			position: 'relative',
			width: '100%',
			padding: 20,
			backgroundColor: theme.colors.background,
		},
		headerText: {
			fontSize: FontSize.base,
			fontFamily: theme.fonts.regular.fontFamily,
			marginBottom: 20,
		},
		button: {
			marginVertical: 20,
		},
		errorText: {
			fontSize: theme.size.xs,
			fontFamily: theme.fonts.regular.fontFamily,
			color: theme.colors.error,
		},
		buttonText: {
			fontSize: theme.size.sm,
			fontFamily: theme.fonts.semibold.fontFamily,
			color: theme.colors.onPrimary,
		},
	})
