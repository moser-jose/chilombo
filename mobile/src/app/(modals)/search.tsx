import React, { useMemo, useState } from 'react'
import {
	View,
	Text,
	StyleSheet,
	TouchableOpacity,
	Dimensions,
	ScrollView,
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { Image } from 'expo-image'
import { router } from 'expo-router'
import { TextInput } from '@/src/components/Themed'
import { useTheme } from '@/src/hooks/useTheme'
import { completedServices, services } from '@/src/constants/services'
import { Theme } from '@/src/types/theme'
import CompletedServiceCard from '@/src/components/ui/CompletedServiceCard'
const { width, height } = Dimensions.get('window')

const SeparatorList = ({ title, theme }: { title: string; theme: Theme }) => {
	return (
		<View
			style={{
				paddingBottom: 16,
				flexDirection: 'row',
				gap: 10,
				flex: 1,
				alignItems: 'center',
			}}
		>
			<View style={{ flex: 0 }}>
				<Text
					style={{
						fontSize: theme.size.xsB,
						fontFamily: theme.fonts.medium.fontFamily,
						color: theme.colors.text,
					}}
				>
					{title}
				</Text>
			</View>
			<View
				style={{ flex: 1, height: 1, backgroundColor: theme.colors.border }}
			/>
		</View>
	)
}

const SearchResultsModal = () => {
	const [searchTerm, setSearchTerm] = useState('')

	const { theme } = useTheme()

	const styles = useStyles(theme)

	const filteredServices = useMemo(() => {
		if (!searchTerm) return []
		const term = searchTerm.toLowerCase()
		return services.filter(service =>
			service.service.toLowerCase().includes(term),
		)
	}, [searchTerm])

	const filteredCompletedServices = useMemo(() => {
		if (!searchTerm) return []
		const term = searchTerm.toLowerCase()
		return completedServices.filter(
			service =>
				service.title.toLowerCase().includes(term) ||
				service.description.toLowerCase().includes(term),
		)
	}, [searchTerm])

	const handleSearch = (term: string) => {
		setSearchTerm(term)
	}

	const allResults = [...filteredServices, ...filteredCompletedServices]

	return (
		<>
			<View style={styles.modalContainer}>
				<View style={styles.modalContent}>
					<View style={styles.searchContainer}>
						<TextInput
							type="text"
							placeholder="Serviço, categoria, etc."
							icon="search-outline"
							value={searchTerm}
							onChangeText={handleSearch}
							style={{ flex: 1 }}
						/>
					</View>

					<ScrollView
						style={styles.scrollContainer}
						showsVerticalScrollIndicator={false}
						contentContainerStyle={styles.scrollContent}
					>
						{allResults.length > 0 ? (
							<>
								{filteredServices.length > 0 && (
									<View style={styles.sectionContainer}>
										<SeparatorList theme={theme} title="Nossos Serviços" />
										{filteredServices.map(item => (
											<TouchableOpacity
												key={item.id}
												style={styles.resultItem}
												onPress={() => {
													router.push({
														pathname: item.route as any,
														params: { id: item.id, origin: 'search' },
													})
												}}
												activeOpacity={0.7}
											>
												<View style={styles.serviceItem}>
													<Image
														source={theme.dark ? item.iconDark : item.icon}
														style={styles.serviceIcon}
														contentFit="contain"
													/>
													<View style={styles.serviceInfo}>
														<Text style={styles.serviceName}>
															{item.service}
														</Text>
													</View>
												</View>
											</TouchableOpacity>
										))}
									</View>
								)}

								{filteredCompletedServices.length > 0 && (
									<View style={styles.sectionContainer}>
										<SeparatorList theme={theme} title="Serviços realizados" />
										<View style={styles.completedServicesGrid}>
											{filteredCompletedServices.map((item, index) => (
												<CompletedServiceCard
													key={item.id}
													data={item}
													origin="search"
													style={[
														styles.completedServiceItem,
														index % 2 === 0
															? styles.leftItem
															: styles.rightItem,
													]}
													styleContainer={styles.styleContainer}
													styleTitle={styles.completedServiceTitle}
												/>
											))}
										</View>
									</View>
								)}
							</>
						) : (
							<View style={styles.noResultsContainer}>
								<Ionicons
									name="search-outline"
									size={48}
									color={theme.colors.muted}
								/>
								<Text style={styles.noResultsText}>
									{searchTerm
										? 'Nenhum resultado encontrado'
										: 'Escreva o serviço que procura'}
								</Text>
							</View>
						)}
					</ScrollView>
				</View>
			</View>
		</>
	)
}
const useStyles = (theme: Theme) =>
	StyleSheet.create({
		modalContainer: {},

		inputText: {
			flex: 1,
			marginLeft: 10,
			fontSize: theme.size.xsB,
			fontFamily: theme.fonts.regular.fontFamily,
			color: 'red',
			width: width * 0.7,
		},
		completedServiceTitle: {
			fontSize: theme.size.sm,
		},
		leftContainerRight: {
			flexDirection: 'row',
			alignItems: 'center',
			gap: 10,
		},
		rightContainerRightFilter: {
			borderLeftWidth: 1,
			borderLeftColor: '#262733',
			paddingLeft: 14,
		},

		modalContent: {
			backgroundColor: theme.colors.background,
			borderTopLeftRadius: 20,
			borderTopRightRadius: 20,
			height: height * 0.87,
		},
		header: {
			flexDirection: 'row',
			justifyContent: 'space-between',
			alignItems: 'center',
			paddingHorizontal: 16,
			marginBottom: 5,
			paddingVertical: 12,
			backgroundColor: 'rgba(201, 199, 199, 0.77)', //'rgba(28, 34, 44, 0.86)',
			borderTopLeftRadius: 20,
			borderTopRightRadius: 20,
		},
		title: {
			fontSize: theme.size.base,
			fontFamily: theme.fonts.semibold.fontFamily,
			color: theme.colors.text,
		},
		closeButtonContainer: {
			backgroundColor: 'rgba(214, 30, 30, 0.58)',
			borderColor: 'rgba(199, 17, 17, 0.58)',
			borderWidth: 1,
			borderRadius: 12,
			width: 30,
			height: 30,
			alignItems: 'center',
			justifyContent: 'center',
		},
		filterButtonContainer: {
			backgroundColor: theme.colors.ImputBackgroundColors, // 'rgba(0, 0, 0, 0.1)',
			borderColor: theme.colors.borderInput,
			borderWidth: 1,
			borderRadius: 15,
			width: 45,
			height: 45,
			alignItems: 'center',
			justifyContent: 'center',
			marginBottom: 12,
		},
		closeButton: {
			padding: 8,
			alignItems: 'center',
			justifyContent: 'center',
			width: 35,
			height: 35,
		},
		searchContainer: {
			flexDirection: 'row',
			gap: 16,
			alignItems: 'center',
			padding: 16,
		},
		scrollContainer: {
			flex: 1,
		},
		scrollContent: {
			paddingHorizontal: 16,
			paddingBottom: 20,
		},
		sectionContainer: {
			marginBottom: 16,
		},
		completedServicesGrid: {
			flexDirection: 'row',
			flexWrap: 'wrap',
			justifyContent: 'space-between',
			marginTop: 8,
		},

		resultItem: {
			marginBottom: 16,
			backgroundColor: theme.colors.ImputBackgroundColors,
			borderColor: theme.colors.borderInput,
			borderRadius: 10,
			borderWidth: 1.2,
			shadowRadius: 3.84,
			elevation: 5,
		},
		serviceItem: {
			flexDirection: 'row',
			alignItems: 'center',
			padding: 12,
		},
		serviceIcon: {
			width: 40,
			height: 40,
			borderRadius: 3,
		},
		serviceInfo: {
			marginLeft: 12,
			flex: 1,
		},
		serviceName: {
			fontSize: theme.size.sm,
			fontFamily: theme.fonts.semibold.fontFamily,
			color: theme.colors.text,
		},
		completedServicesWrapper: {
			flexDirection: 'row',
			flexWrap: 'wrap',
			justifyContent: 'space-between',
			paddingHorizontal: 8,
		},
		completedServiceItem: {
			width: (width - 48) / 2, // Account for padding and gap
			backgroundColor: theme.colors.ImputBackgroundColors,
			borderColor: theme.colors.borderInput,
			borderRadius: 10,
			borderWidth: 1.2,
			marginBottom: 16,
			overflow: 'hidden',
		},
		leftItem: {
			marginRight: 4,
		},
		rightItem: {
			marginLeft: 4,
		},
		styleContainer: {
			height: 120,
		},
		completedServiceInfo: {
			padding: 8,
		},

		completedServiceDescription: {
			fontSize: theme.size.xs,
			fontFamily: theme.fonts.regular.fontFamily,
			color: theme.colors.colorIconInput,
			marginBottom: 4,
		},
		ratingContainer: {
			flexDirection: 'row',
			alignItems: 'center',
		},
		ratingText: {
			marginLeft: 4,
			fontSize: theme.size.xs,
			fontFamily: theme.fonts.medium.fontFamily,
			color: theme.colors.text,
		},
		likesText: {
			marginLeft: 4,
			fontSize: theme.size.xs,
			fontFamily: theme.fonts.regular.fontFamily,
			color: theme.colors.colorIconInput,
		},
		noResultsContainer: {
			flex: 1,
			alignItems: 'center',
			justifyContent: 'center',
			paddingBottom: height * 0.1,
		},
		noResultsText: {
			marginTop: 16,
			fontSize: theme.size.sm,
			fontFamily: theme.fonts.medium.fontFamily,
			color: theme.colors.muted,
			textAlign: 'center',
		},
	})

export default SearchResultsModal
