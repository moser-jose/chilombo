import { FlatList, StyleSheet } from 'react-native'
import CompletedServiceCard from '@/src/components/ui/CompletedServiceCard'
import { completedServices } from '@/src/constants/services'

export default function ServicesScreen() {
	return (
		<FlatList
			contentInsetAdjustmentBehavior="automatic"
			contentContainerStyle={styles.content}
			data={completedServices}
			keyExtractor={item => item.id.toString()}
			renderItem={({ item }) => (
				<CompletedServiceCard data={item} style={styles.card} />
			)}
		/>
	)
}

const styles = StyleSheet.create({
	content: { padding: 16, gap: 8 },
	card: { width: '100%' },
})
