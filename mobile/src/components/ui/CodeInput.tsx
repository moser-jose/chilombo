import { useRef, useState } from 'react'
import {
	Pressable,
	StyleSheet,
	Text,
	TextInput,
	TextInputInstance,
	View,
} from 'react-native'
import { useTheme } from '@/src/hooks/useTheme'
import { Theme } from '@/src/types/theme'

const LENGTH = 6

type CodeInputProps = {
	value: string
	onChangeText: (code: string) => void
}

// Um único campo por cima das caixas: permite colar e o preenchimento automático do código.
export default function CodeInput({ value, onChangeText }: CodeInputProps) {
	const { theme } = useTheme()
	const styles = makeStyles(theme)
	const inputRef = useRef<TextInputInstance>(null)
	const [isFocused, setIsFocused] = useState(false)
	const active = Math.min(value.length, LENGTH - 1)

	return (
		<Pressable
			style={styles.container}
			onPress={() => inputRef.current?.focus()}
			accessible={false}
		>
			{Array.from({ length: LENGTH }, (_, index) => (
				<View
					key={index}
					style={[
						styles.box,
						isFocused && index === active && styles.boxActive,
					]}
				>
					<Text style={styles.digit}>{value[index] ?? ''}</Text>
				</View>
			))}
			<TextInput
				ref={inputRef}
				testID="code-input"
				accessibilityLabel="Código de verificação de 6 dígitos"
				value={value}
				onChangeText={text =>
					onChangeText(text.replace(/\D/g, '').slice(0, LENGTH))
				}
				keyboardType="number-pad"
				textContentType="oneTimeCode"
				autoComplete="one-time-code"
				caretHidden
				onFocus={() => setIsFocused(true)}
				onBlur={() => setIsFocused(false)}
				style={styles.input}
			/>
		</Pressable>
	)
}

const makeStyles = (theme: Theme) =>
	StyleSheet.create({
		container: {
			flexDirection: 'row',
			gap: 8,
			width: '100%',
			marginBottom: 20,
		},
		box: {
			flex: 1,
			height: 52,
			borderRadius: 12,
			borderWidth: 1,
			borderColor: theme.colors.borderInput,
			backgroundColor: theme.colors.ImputBackgroundColors,
			alignItems: 'center',
			justifyContent: 'center',
		},
		boxActive: {
			borderColor: theme.colors.primary,
			borderWidth: 2,
		},
		digit: {
			fontSize: theme.size.base,
			fontFamily: theme.fonts.semibold.fontFamily,
			color: theme.colors.text,
		},
		input: {
			position: 'absolute',
			top: 0,
			bottom: 0,
			left: 0,
			right: 0,
			opacity: 0.01,
		},
	})
