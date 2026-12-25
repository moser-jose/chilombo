import { useState } from 'react'
import {
	FlatList,
	Image,
	StyleSheet,
	useWindowDimensions,
	View,
} from 'react-native'
import { useTheme } from '@/src/hooks/useTheme'
import { Theme } from '@/src/types/theme'

const GAP = 12
const PADDING = 16

const banners = [
	{
		id: 'residencial',
		label: 'Obtenha 25% de desconto em limpeza residencial',
		image: require('../../../assets/limpeza.jpg'),
	},
	{
		id: 'descontos',
		label: 'Descontos de 30% em todos os serviços até Dezembro',
		image: require('../../../assets/banner.jpg'),
	},
]

export default function Carroucel() {
	const { theme } = useTheme()
	const styles = makeStyles(theme)
	const { width } = useWindowDimensions()
	const [active, setActive] = useState(0)
	const cardWidth = width - PADDING * 2 - GAP

	return (
		<View testID="carousel-component">
			<FlatList
				testID="carousel"
				horizontal
				data={banners}
				keyExtractor={item => item.id}
				showsHorizontalScrollIndicator={false}
				snapToInterval={cardWidth + GAP}
				decelerationRate="fast"
				contentContainerStyle={styles.list}
				onMomentumScrollEnd={event =>
					setActive(
						Math.round(event.nativeEvent.contentOffset.x / (cardWidth + GAP)),
					)
				}
				renderItem={({ item }) => (
					<Image
						source={item.image}
						accessible
						accessibilityLabel={item.label}
						resizeMode="cover"
						style={[styles.banner, { width: cardWidth }]}
					/>
				)}
			/>
			<View testID="pagination" style={styles.pagination}>
				{banners.map((item, index) => (
					<View
						key={item.id}
						style={[styles.dot, index === active && styles.dotActive]}
					/>
				))}
			</View>
		</View>
	)
}

const makeStyles = (theme: Theme) =>
	StyleSheet.create({
		list: {
			gap: GAP,
			paddingHorizontal: PADDING,
		},
		banner: {
			height: undefined,
			aspectRatio: 2,
			borderRadius: 20,
		},
		pagination: {
			flexDirection: 'row',
			gap: 5,
			marginTop: 12,
			paddingHorizontal: PADDING,
		},
		dot: {
			width: 6,
			height: 6,
			borderRadius: 3,
			backgroundColor: theme.colors.borderInput,
		},
		dotActive: {
			width: 16,
			backgroundColor: theme.colors.primary,
		},
	})
