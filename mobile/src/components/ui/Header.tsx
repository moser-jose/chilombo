import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import * as Location from 'expo-location'
import { useState, useEffect } from 'react'
import { useUser } from '@clerk/expo'
import { Image } from 'expo-image'
import { useRouter } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useTheme } from '@/src/hooks/useTheme'
import { Theme } from '@/src/types/theme'

const Header = () => {
	const [address, setAddress] =
		useState<Location.LocationGeocodedAddress | null>(null)
	const { theme } = useTheme()
	const insets = useSafeAreaInsets()
	const styles = makeStyles(theme)
	const { user } = useUser()
	const router = useRouter()

	useEffect(() => {
		async function getCurrentLocation() {
			const { status } = await Location.requestForegroundPermissionsAsync()
			if (status !== 'granted') return

			const { coords } = await Location.getCurrentPositionAsync({})
			const [result] = await Location.reverseGeocodeAsync(coords)
			if (result) setAddress(result)
		}

		// A localização é só informativa: com o GPS desligado o cabeçalho fica sem ela.
		getCurrentLocation().catch(error => console.warn(error))
	}, [])

	return (
		<View style={[styles.container, { paddingTop: insets.top + 8 }]}>
			<View style={styles.userRow}>
				<TouchableOpacity
					onPress={() => router.push('/(user)')}
					accessibilityRole="button"
					accessibilityLabel="Abrir perfil"
				>
					<Image
						style={styles.profileImage}
						source={{ uri: user?.imageUrl }}
						contentFit="cover"
					/>
				</TouchableOpacity>
				<View style={styles.userText}>
					<Text style={styles.greeting} numberOfLines={1}>
						Olá, {user?.firstName}
					</Text>
					{address && (
						<View style={styles.locationContainer}>
							<Ionicons
								name="location-outline"
								size={14}
								color={theme.colors.primary}
							/>
							<Text style={styles.locationText} numberOfLines={1}>
								{address.city}, {address.isoCountryCode}
							</Text>
						</View>
					)}
				</View>
			</View>

			<TouchableOpacity
				style={styles.search}
				activeOpacity={0.8}
				onPress={() => router.push('/(modals)/search')}
				accessibilityRole="search"
				accessibilityLabel="Pesquisar serviço"
			>
				<Ionicons
					name="search-outline"
					size={20}
					color={theme.colors.colorIconInput}
				/>
				<Text style={styles.searchText}>De que serviço precisa?</Text>
			</TouchableOpacity>
		</View>
	)
}

const makeStyles = (theme: Theme) =>
	StyleSheet.create({
		container: {
			backgroundColor: theme.colors.backgroundHeader,
			paddingHorizontal: 16,
			paddingBottom: 16,
			gap: 14,
			borderBottomWidth: 0.5,
			borderBottomColor: theme.colors.border,
		},
		userRow: {
			flexDirection: 'row',
			alignItems: 'center',
			gap: 12,
		},
		profileImage: {
			width: 44,
			height: 44,
			borderRadius: 22,
			borderWidth: 2,
			borderColor: theme.colors.primary,
		},
		userText: {
			flex: 1,
		},
		greeting: {
			color: theme.colors.textHeader,
			fontSize: theme.size.smB,
			fontFamily: theme.fonts.semibold.fontFamily,
		},
		locationContainer: {
			flexDirection: 'row',
			alignItems: 'center',
			gap: 4,
		},
		locationText: {
			flexShrink: 1,
			color: theme.colors.muted,
			fontSize: theme.size.xs,
			fontFamily: theme.fonts.regular.fontFamily,
		},
		search: {
			flexDirection: 'row',
			alignItems: 'center',
			gap: 10,
			height: 48,
			paddingHorizontal: 14,
			borderRadius: 12,
			borderWidth: 1,
			borderColor: theme.colors.borderInput,
			backgroundColor: theme.colors.ImputBackgroundColors,
		},
		searchText: {
			color: theme.colors.colorIconInput,
			fontSize: theme.size.md,
			fontFamily: theme.fonts.regular.fontFamily,
		},
	})
export default Header
