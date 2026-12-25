/* eslint-disable react-native/no-color-literals */

import {
	View,
	StyleSheet,
	TouchableOpacity,
	StyleProp,
	ViewStyle,
} from 'react-native'
import { FontSize } from '../../constants/FontSize'
import { Ionicons } from '@expo/vector-icons'
import { Text } from '@/src/components/Themed'
import { useTheme } from '@/src/hooks/useTheme'
import { Theme } from '@/src/types/theme'

type SeparatorProps = {
	onPress?: () => void
	text: string
	more?: boolean
	style?: StyleProp<ViewStyle>
}

export const Separator = ({ onPress, text, style, more }: SeparatorProps) => {
	const { theme } = useTheme()
	const styles = makeStyles(theme)
	return (
		<View style={[styles.container, style]}>
			<View style={styles.textContainer}>
				<Text style={styles.text}>{text}</Text>
				{more && (
					<TouchableOpacity
						activeOpacity={0.8}
						onPress={onPress}
						hitSlop={12}
						accessibilityRole="button"
						accessibilityLabel={`Ver mais: ${text}`}
						style={styles.vermais}
					>
						<Text style={styles.vermaisText}>Ver mais</Text>
						<Ionicons
							name="chevron-forward-outline"
							size={16}
							color={theme.colors.primary}
						/>
					</TouchableOpacity>
				)}
			</View>
		</View>
	)
}
const makeStyles = (theme: Theme) =>
	StyleSheet.create({
		container: {
			flexDirection: 'row',
			alignItems: 'center',
			marginHorizontal: 16,
			marginTop: 28,
			marginBottom: 14,
		},
		textContainer: {
			flex: 1,
			alignItems: 'center',
			justifyContent: 'space-between',
			flexDirection: 'row',
		},
		text: {
			fontSize: FontSize.smB,
			fontFamily: theme.fonts.semibold.fontFamily,
		},
		vermais: {
			flexDirection: 'row',
			alignItems: 'center',
			gap: 2,
		},
		vermaisText: {
			fontSize: FontSize.xsB,
			fontFamily: theme.fonts.medium.fontFamily,
			color: theme.colors.primary,
		},
	})
