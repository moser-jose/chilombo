import CarouselCard from '@/src/components/ui/Carroucel'
import Header from '@/src/components/ui/Header'
import UserProfile from '@/src/components/ui/EmployersCard'
import { useRouter } from 'expo-router'
import { FlatList, ScrollView, StyleSheet } from 'react-native'
import { Separator } from '@/src/components/ui/Separator'
import ServicesCard from '@/src/components/ui/ServicesCard'
import CompletedServiceCard from '@/src/components/ui/CompletedServiceCard'
import { View, Text } from '@/src/components/Themed'
import { useTheme } from '@/src/hooks/useTheme'
import { completedServices, services } from '@/src/constants/services'
const users = [
	{
		id: 1,
		firstname: 'Antônio',
		lastname: 'Silva',
		image: 'https://randomuser.me/api/portraits/men/5.jpg',
		role: 'Vendedor',
	},
	{
		id: 2,
		firstname: 'Miguel',
		lastname: 'Silva',
		//image: '',
		role: 'Analista',
	},
	{
		id: 3,
		firstname: 'Marcos',
		lastname: 'Silva',
		image: 'https://randomuser.me/api/portraits/men/10.jpg',
		role: 'Vendedor',
	},
	{
		id: 4,
		firstname: 'João',
		lastname: 'Oliveira',
		image: 'https://randomuser.me/api/portraits/men/15.jpg',
		role: 'RH',
	},
	{
		id: 5,
		firstname: 'Marta',
		lastname: 'Santos',
		image: 'https://randomuser.me/api/portraits/women/7.jpg',
		role: 'Operações',
	},
	{
		id: 6,
		firstname: 'João',
		lastname: 'Oliveira',
		image: 'https://randomuser.me/api/portraits/men/20.jpg',
		role: 'Fiscal',
	},
]

import Services from '@/src/components/ui/Services'
import Colors from '@/src/constants/Theme'
import { Theme } from '@/src/types/theme'

export default function HomeScreen() {
	const { theme } = useTheme()
	const router = useRouter()
	const styles = makeStyle(theme)

	return (
		<View style={styles.screen}>
			<Header />
			<ScrollView
				showsVerticalScrollIndicator={false}
				contentContainerStyle={styles.content}
			>
				<Text style={styles.textTitle}>Serviços completos para a sua casa</Text>

				<CarouselCard />

				<Separator
					text="Nossos Serviços"
					more
					onPress={() => router.push('/(main)/(categories)')}
				/>
				<FlatList
					horizontal
					showsHorizontalScrollIndicator={false}
					keyExtractor={item => item.id.toString()}
					data={services}
					contentContainerStyle={styles.row}
					renderItem={({ item }) => <ServicesCard data={item} />}
				/>

				<Separator text="Mais procurados" />
				<Services services={services.slice(0, 4)} />

				<Separator text="Nossa equipe" />
				<FlatList
					horizontal
					showsHorizontalScrollIndicator={false}
					keyExtractor={item => item.id.toString()}
					data={users}
					contentContainerStyle={styles.row}
					renderItem={({ item }) => <UserProfile data={item} />}
				/>

				<Separator
					text="Serviços Realizados"
					more
					onPress={() => router.push('/(main)/(services)')}
				/>
				<FlatList
					horizontal
					showsHorizontalScrollIndicator={false}
					data={completedServices}
					keyExtractor={item => item.id.toString()}
					contentContainerStyle={styles.row}
					renderItem={({ item }) => (
						<CompletedServiceCard data={item} origin="home" />
					)}
				/>
			</ScrollView>
		</View>
	)
}

const makeStyle = (theme: Theme) =>
	StyleSheet.create({
		screen: {
			flex: 1,
		},
		content: {
			paddingTop: 20,
			paddingBottom: 24,
		},
		row: {
			gap: 12,
			paddingHorizontal: 16,
		},
		textTitle: {
			fontSize: theme.size.lg,
			lineHeight: 32,
			fontFamily: theme.fonts.bold.fontFamily,
			paddingHorizontal: 16,
			marginBottom: 16,
		},
	})
