import { ScrollView, StyleSheet } from 'react-native'
import Services from '@/src/components/ui/Services'
import { services } from '@/src/constants/services'

export default function CategoriesScreen() {
	return (
		<ScrollView
			contentInsetAdjustmentBehavior="automatic"
			contentContainerStyle={styles.content}
		>
			<Services services={services} />
		</ScrollView>
	)
}

const styles = StyleSheet.create({
	content: { paddingVertical: 16 },
})
