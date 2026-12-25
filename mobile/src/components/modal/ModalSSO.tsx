import {
	TouchableWithoutFeedback,
	Modal,
	StyleSheet,
	Keyboard,
} from 'react-native'
import { Text, View } from '../Themed'
import { Ionicons } from '@expo/vector-icons'
import { useEffect, useState } from 'react'
import { ClerkAPIError } from '@clerk/expo/types'
import { router } from 'expo-router'
import * as Haptics from 'expo-haptics'
import { isClerkAPIResponseError } from '@clerk/expo'
import { useSignUp } from '@clerk/expo/legacy'
import { TouchableOpacity } from '../Themed'
import CodeInput from '../ui/CodeInput'
import { maskEmail } from '@/src/utils/maskEmail'
import { useTheme } from '@/src/hooks/useTheme'
import { Theme } from '@/src/types/theme'
interface ModalSSOProps {
	openModal: boolean
	isDark: boolean
	emailAddress: string
}

export function ModalSSO({ openModal, isDark, emailAddress }: ModalSSOProps) {
	const { isLoaded, signUp, setActive } = useSignUp()

	const [code, setCode] = useState('')
	const [errors, setErrors] = useState<ClerkAPIError[]>([])
	const [isLoading, setIsLoading] = useState(false)

	const { theme } = useTheme()
	const styles = makeStyles(theme as Theme)

	const onVerifyPress = async () => {
		if (!isLoaded) return
		if (process.env.EXPO_OS === 'ios') {
			await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)
		}
		setIsLoading(true)

		try {
			const signUpAttempt = await signUp.attemptEmailAddressVerification({
				code,
			})

			if (signUpAttempt.status === 'complete') {
				await setActive({ session: signUpAttempt.createdSessionId })
				router.replace('/(main)')
			} else {
				setErrors([
					{
						code: 'verification_incomplete',
						message: 'Verificação incompleta',
						longMessage:
							'Não foi possível concluir a verificação. Tente novamente.',
					},
				])
			}
		} catch (err) {
			if (isClerkAPIResponseError(err)) {
				setErrors(err.errors)
			}
		} finally {
			setIsLoading(false)
		}
	}

	const closeModal = async () => {
		if (process.env.EXPO_OS === 'ios') {
			await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)
		}
		router.back()
	}
	useEffect(() => {
		let timeoutId: ReturnType<typeof setTimeout> | undefined

		if (errors.length > 0) {
			timeoutId = setTimeout(() => {
				setErrors([])
			}, 3000)
		}

		return () => {
			if (timeoutId) {
				clearTimeout(timeoutId)
			}
		}
	}, [errors])

	return (
		<Modal
			visible={openModal}
			statusBarTranslucent={true}
			transparent={true}
			animationType="slide"
		>
			<View style={styles.modalOverlay}>
				<View style={styles.contentModal}>
					{errors.map(error => (
						<View
							key={error.longMessage}
							style={{
								padding: 10,
								borderRadius: 10,
								marginBottom: 10,
								position: 'relative',
								alignSelf: 'center',
								justifyContent: 'center',
								alignItems: 'center',
								top: 70,
								left: 0,
								right: 0,
							}}
						>
							<View
								style={{
									width: '90%',
									backgroundColor: 'rgba(255, 0, 0, 0.71)',
									padding: 10,
									borderRadius: 12,
									marginBottom: 10,
								}}
							>
								<Text
									style={{
										color: 'white',
										fontFamily: theme.fonts.regular.fontFamily,
										fontSize: 16,
									}}
								>
									{error.longMessage}
								</Text>
							</View>
						</View>
					))}

					<TouchableWithoutFeedback
						accessible={false}
						onPress={Keyboard.dismiss}
					>
						<View style={styles.cardModal}>
							<View style={styles.modalIconContainer}>
								<Ionicons name="mail" size={30} color={theme.colors.text} />
							</View>
							<Text style={styles.titleModal}>
								Insira o Código de verificação
							</Text>
							<Text style={styles.descModal}>
								Enviamos um código de verificação para o e-mail{' '}
								<Text
									style={{
										fontFamily: theme.fonts.medium.fontFamily,
										fontSize: theme.size.xs,
										color: theme.colors.text,
									}}
								>
									{maskEmail(emailAddress)}
								</Text>
							</Text>
							<CodeInput value={code} onChangeText={setCode} />

							<View
								style={{
									flexDirection: 'row',
									gap: 10,
									justifyContent: 'center',
									alignItems: 'center',
								}}
							>
								<TouchableOpacity
									type="secondary"
									style={[styles.btn, styles.cancelBtn]}
									onPress={closeModal}
								>
									<Text>Cancelar</Text>
								</TouchableOpacity>
								<TouchableOpacity
									style={styles.btn}
									type="primary"
									onPress={onVerifyPress}
								>
									<Text style={{ color: theme.colors.onPrimary }}>
										Verificar
									</Text>
								</TouchableOpacity>
							</View>
						</View>
					</TouchableWithoutFeedback>
				</View>
			</View>
		</Modal>
	)
}

const makeStyles = (theme: Theme) =>
	StyleSheet.create({
		modalOverlay: {
			flex: 1,
			backgroundColor: 'rgba(0, 0, 0, 0.6)',
			justifyContent: 'center',
			alignItems: 'center',
		},
		modalIconContainer: {
			width: 60,
			height: 60,
			backgroundColor: theme.colors.textMuted,
			borderRadius: 40,
			justifyContent: 'center',
			alignItems: 'center',
			marginBottom: 20,
		},
		descModal: {
			fontSize: theme.size.xs,
			opacity: 0.7,
			textAlign: 'center',
			marginBottom: 14,
			fontFamily: theme.fonts.regular.fontFamily,
			color: theme.colors.text,
		},
		titleModal: {
			fontSize: theme.size.sm,
			textAlign: 'center',
			fontFamily: theme.fonts.bold.fontFamily,
			marginBottom: 14,
			color: theme.colors.text,
		},
		cardModal: {
			width: '100%',
			alignItems: 'center',
			justifyContent: 'center',
		},
		contentModal: {
			backgroundColor: theme.colors.background,
			borderRadius: 25,
			padding: 20,
			width: '85%',
			position: 'relative',
			alignItems: 'center',
			justifyContent: 'center',
			shadowColor: '#000',
			borderWidth: 1,
			borderColor: theme.colors.tint,
			shadowOffset: {
				width: 0,
				height: 2,
			},
			shadowOpacity: 0.25,
			shadowRadius: 4,
			elevation: 5,
		},

		buttonModal: {
			width: '90%',
			backgroundColor: 'black',
			justifyContent: 'center',
			alignItems: 'center',
			height: 56,
			borderRadius: 8,
		},
		containerModal: {
			flex: 1,
			justifyContent: 'center',
			alignItems: 'center',
		},
		button: {
			padding: '3.8%',
			borderRadius: 16,
			width: '100%',
			alignItems: 'center',
			flexDirection: 'row',
			justifyContent: 'center',
			gap: 10,
			marginBottom: 14,
		},
		buttonText: {
			fontSize: theme.size.base,
			fontFamily: theme.fonts.regular.fontFamily,
			letterSpacing: 0.5,
		},
		cancelBtn: {
			backgroundColor: theme.colors.cancelButton,
		},

		btn: {
			flex: 1,
			justifyContent: 'center',
			alignItems: 'center',
			borderRadius: 8,
		},
	})
