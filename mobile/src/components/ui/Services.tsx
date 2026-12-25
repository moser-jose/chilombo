import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { Image } from 'expo-image'
import { router } from 'expo-router'
import Star from './Star'
import { useTheme } from '@/src/hooks/useTheme'
import { type Service } from '@/src/constants/services'
import { Theme } from '@/src/types/theme'
import { formatKwanza } from '@/src/utils/currency'

export default function Services({ services }: { services: Service[] }) {
	const { theme } = useTheme()
	const styles = makeStyles(theme)
	return (
		<View testID="services-container" style={styles.grid}>
			{services.map(item => (
				<TouchableOpacity
					key={item.id}
					testID="service-item"
					activeOpacity={0.8}
					accessibilityRole="button"
					style={styles.card}
					onPress={() =>
						router.push({
							pathname: '/(services)/service-details',
							params: { id: item.id, origin: 'home' },
						})
					}
				>
					<View>
						<Image
							source={item.image}
							style={styles.image}
							contentFit="cover"
						/>
						<Star rating={item.rating} style={styles.star} />
					</View>
					<View style={styles.content}>
						<Text style={styles.name} numberOfLines={2}>
							{item.name}
						</Text>
						<Text style={styles.priceLabel}>A partir de</Text>
						<Text style={styles.price}>{formatKwanza(item.price)} Kz</Text>
					</View>
				</TouchableOpacity>
			))}
		</View>
	)
}

const makeStyles = (theme: Theme) =>
	StyleSheet.create({
		grid: {
			flexDirection: 'row',
			flexWrap: 'wrap',
			justifyContent: 'space-between',
			rowGap: 16,
			paddingHorizontal: 16,
		},
		card: {
			width: '48%',
			borderRadius: 16,
			overflow: 'hidden',
			borderWidth: 1,
			borderColor: theme.colors.border,
			backgroundColor: theme.colors.ImputBackgroundColors,
		},
		image: {
			width: '100%',
			height: 120,
		},
		star: {
			position: 'absolute',
			top: 8,
			right: 8,
		},
		content: {
			flex: 1,
			padding: 12,
		},
		name: {
			flexGrow: 1,
			fontSize: theme.size.md,
			fontFamily: theme.fonts.semibold.fontFamily,
			color: theme.colors.text,
			marginBottom: 8,
		},
		priceLabel: {
			fontSize: theme.size.xs,
			fontFamily: theme.fonts.regular.fontFamily,
			color: theme.colors.muted,
		},
		price: {
			fontSize: theme.size.md,
			fontFamily: theme.fonts.bold.fontFamily,
			color: theme.colors.text,
		},
	})
