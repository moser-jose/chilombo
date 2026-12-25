import { router, useLocalSearchParams } from 'expo-router'
import React, { useState, useRef } from 'react'
import {
	View,
	StyleSheet,
	Animated,
	Platform,
	TextInput,
	Pressable,
	NativeScrollEvent,
	NativeSyntheticEvent,
} from 'react-native'
import { TouchableOpacity, Text } from '@/src/components/Themed'
import { Image } from 'expo-image'
import { Ionicons } from '@expo/vector-icons'
import PlanCard from '@/src/components/ui/PlanCard'
import { StatusBar } from 'expo-status-bar'
import { LinearGradient } from 'expo-linear-gradient'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import ModalMessage from '@/src/components/modal/ModalMessage'
import { Separator } from '@/src/components/ui/Separator'
import Star from '@/src/components/ui/Star'
import { useTheme } from '@/src/hooks/useTheme'
import { services } from '@/src/constants/services'
import { Theme } from '@/src/types/theme'
import { useCheckoutStore } from '@/src/store/store'
import { SubPlan } from '@/src/types/plans'
import ServicesCompleted from '@/src/components/ui/ServicesCompleted'
import { useShallow } from 'zustand/react/shallow'

const HEADER_HEIGHT = 250
const HEADER_MIN_HEIGHT = Platform.OS === 'ios' ? 90 : 70

export default function ServiceDetailsScreen() {
	const [isMonthly, setIsMonthly] = useState(false)
	const [showAllReviews, setShowAllReviews] = useState(false)
	const [collapsed, setCollapsed] = useState(false)
	const scrollY = useRef(new Animated.Value(0)).current
	const insets = useSafeAreaInsets()
	const [liked, setLiked] = useState(false)
	const [userRating, setUserRating] = useState(0)
	const [showRatingModal, setShowRatingModal] = useState(false)
	const [showCommentModal, setShowCommentModal] = useState(false)
	const [commentText, setCommentText] = useState('')
	const { id, origin } = useLocalSearchParams()
	const { theme } = useTheme()

	const styles = useStyles(theme as Theme)

	const serviceId = typeof id === 'string' ? parseInt(id, 10) : 1
	const service = services.find(s => s.id === serviceId) || services[0]
	const setPlan = useCheckoutStore(useShallow(state => state.setPlan))

	const getPrice = (basePrice: number) => {
		return isMonthly ? basePrice * 0.8 : basePrice // 20% desconto para planos mensais
	}

	const handlePlanSelection = (plan: SubPlan) => {
		const period = isMonthly
			? service.plan.mensal.title
			: service.plan.diario.title
		setPlan({ ...plan, price: getPrice(plan.price), period })
		router.push('/(checkout)/address-select')
	}

	const renderRating = (rating: number) => {
		return (
			<View style={styles.starContainer}>
				{[...Array(5)].map((_, index) => (
					<Ionicons
						key={index}
						name={index < rating ? 'star' : 'star-outline'}
						size={16}
						color="rgb(245, 194, 26)"
					/>
				))}
			</View>
		)
	}

	const visibleReviews = showAllReviews
		? service.comments
		: service.comments.slice(0, 2)

	const headerHeight = scrollY.interpolate({
		inputRange: [0, HEADER_HEIGHT - HEADER_MIN_HEIGHT],
		outputRange: [HEADER_HEIGHT, HEADER_MIN_HEIGHT],
		extrapolate: 'clamp',
	})

	const headerOpacity = scrollY.interpolate({
		inputRange: [0, HEADER_HEIGHT - HEADER_MIN_HEIGHT, HEADER_HEIGHT],
		outputRange: [1, 0.3, 0],
		extrapolate: 'clamp',
	})

	const titleOpacity = scrollY.interpolate({
		inputRange: [0, 60, 90],
		outputRange: [0, 0.5, 1],
		extrapolate: 'clamp',
	})

	const imageScale = scrollY.interpolate({
		inputRange: [-100, 0],
		outputRange: [1.2, 1],
		extrapolateLeft: 'extend',
		extrapolateRight: 'clamp',
	})

	const titleTranslate = scrollY.interpolate({
		inputRange: [0, HEADER_HEIGHT - HEADER_MIN_HEIGHT],
		outputRange: [0, -50],
		extrapolate: 'clamp',
	})

	const handleLike = () => {
		setLiked(!liked)
	}

	const handleRating = (rating: number) => {
		setUserRating(rating)
	}

	const handleCommentSubmit = () => {
		if (commentText.trim()) {
			setCommentText('')
			setShowCommentModal(false)
		}
	}

	const renderUserRatingStars = () => {
		return (
			<View style={styles.userRatingContainer}>
				{[...Array(5)].map((_, index) => (
					<TouchableOpacity
						type="tertiary"
						key={index}
						onPress={() => handleRating(index + 1)}
						style={styles.userRatingStar}
					>
						<Ionicons
							name={index < userRating ? 'star' : 'star-outline'}
							size={32}
							color={index < userRating ? 'rgb(245, 194, 26)' : '#aaa'}
						/>
					</TouchableOpacity>
				))}
			</View>
		)
	}
	return (
		<>
			<View style={styles.container}>
				{/* Sobre a foto escura a hora tem de ser clara. */}
				<StatusBar style={collapsed && !theme.dark ? 'dark' : 'light'} />
				<Animated.View
					style={[
						styles.stickyHeader,
						origin === 'search'
							? {
									paddingVertical: 10,
									opacity: titleOpacity,
								}
							: {
									height: HEADER_MIN_HEIGHT + 10,
									paddingTop: insets.top,
									paddingVertical: 10,
									opacity: titleOpacity,
								},
					]}
				>
					<TouchableOpacity
						type="tertiary"
						style={styles.backButtonSticky}
						onPress={() => router.back()}
					>
						<Ionicons name="chevron-back" size={20} color={theme.colors.text} />
					</TouchableOpacity>
					<Animated.Text
						style={[styles.stickyTitle, { opacity: titleOpacity }]}
						numberOfLines={1}
					>
						{service.name}
					</Animated.Text>
				</Animated.View>

				<Animated.ScrollView
					showsVerticalScrollIndicator={false}
					scrollEventThrottle={16}
					onScroll={Animated.event(
						[{ nativeEvent: { contentOffset: { y: scrollY } } }],
						{
							useNativeDriver: false,
							listener: (e: NativeSyntheticEvent<NativeScrollEvent>) =>
								setCollapsed(e.nativeEvent.contentOffset.y > 75),
						},
					)}
					contentContainerStyle={{ paddingTop: 0 }}
				>
					<Animated.View
						style={[
							styles.imageContainer,
							{
								height: headerHeight,
								opacity: headerOpacity,
							},
						]}
					>
						<Animated.View
							style={{
								transform: [{ scale: imageScale }],
							}}
						>
							<Image
								source={service.image}
								style={styles.headerImage}
								contentFit="cover"
							/>
						</Animated.View>
						<LinearGradient
							colors={['rgba(0,0,0,0.7)', 'transparent']}
							style={styles.gradient}
						/>
						<TouchableOpacity
							type="tertiary"
							accessibilityLabel="Voltar"
							style={[styles.backButton, { top: insets.top + 10 }]}
							onPress={() => router.back()}
						>
							<Ionicons name="chevron-back" size={24} color="#fff" />
						</TouchableOpacity>

						<Animated.View
							style={[
								styles.imageOverlay,
								{
									transform: [{ translateY: titleTranslate }],
								},
							]}
						>
							<Text style={styles.serviceTitle}>{service.name}</Text>

							<View style={{ flexDirection: 'row', alignItems: 'center' }}>
								<Star rating={service.rating} />
							</View>
						</Animated.View>
					</Animated.View>

					<View style={styles.mainContent}>
						<View style={styles.engagementContainer}>
							<TouchableOpacity
								type="tertiary"
								style={styles.engagementButton}
								onPress={handleLike}
							>
								<Ionicons
									name={liked ? 'heart' : 'heart-outline'}
									size={24}
									color={liked ? '#FF5959' : theme.colors.text}
								/>
								<Text style={styles.engagementText}>Amar</Text>
							</TouchableOpacity>

							<TouchableOpacity
								type="tertiary"
								style={styles.engagementButton}
								onPress={() => setShowRatingModal(true)}
							>
								<Ionicons
									name={userRating > 0 ? 'star' : 'star-outline'}
									size={24}
									color={
										userRating > 0 ? 'rgb(245, 194, 26)' : theme.colors.text
									}
								/>
								<Text style={styles.engagementText}>Avaliar</Text>
							</TouchableOpacity>

							<TouchableOpacity
								type="tertiary"
								style={styles.engagementButton}
								onPress={() => setShowCommentModal(true)}
							>
								<Ionicons
									name="chatbox-outline"
									size={24}
									color={theme.colors.text}
								/>
								<Text style={styles.engagementText}>Comentar</Text>
							</TouchableOpacity>
						</View>

						<View style={styles.infoCard}>
							<Text style={styles.descriptionTitle}>Sobre o serviço</Text>
							<Text style={styles.description}>{service.description}</Text>

							<View style={styles.statsContainer}>
								<View style={styles.statItem}>
									<Ionicons
										name="timer"
										size={20}
										color={theme.colors.colorIconInput}
									/>
									<Text style={styles.statValue}>{service.duration}</Text>
									<Text style={styles.statLabel}>Duração</Text>
								</View>
								<View style={styles.statItem}>
									<Ionicons
										name="people"
										size={20}
										color={theme.colors.colorIconInput}
									/>
									<Text style={styles.statValue}>{service.professionals}</Text>
									<Text style={styles.statLabel}>Profissionais</Text>
								</View>
								<View style={styles.statItem}>
									<Ionicons
										name="home"
										size={20}
										color={theme.colors.colorIconInput}
									/>
									<Text style={styles.statValue}>{service.services}</Text>
									<Text style={styles.statLabel}>Serviços</Text>
								</View>
							</View>
						</View>
						<Separator text="Benefícios" />
						<View style={styles.benefitsSection}>
							{service.benefits.map(benefit => (
								<View style={styles.benefitItem} key={benefit}>
									<Ionicons
										name="shield-checkmark"
										size={20}
										color={theme.colors.primary}
									/>
									<Text style={styles.benefitText}>{benefit}</Text>
								</View>
							))}
						</View>

						<Separator text="Serviços realizados" />

						<ServicesCompleted services={services.slice(1, 3)} />

						<Separator text="Planos disponíveis" />
						<View style={styles.periodSelector}>
							<TouchableOpacity
								type="tertiary"
								onPress={() => setIsMonthly(false)}
								style={[styles.periodOptionContainer]}
							>
								<Text
									style={[
										styles.periodOption,
										!isMonthly && styles.periodOptionActive,
									]}
								>
									{service.plan.diario.title}
								</Text>
							</TouchableOpacity>
							<TouchableOpacity
								type="tertiary"
								onPress={() => setIsMonthly(true)}
								style={[styles.periodOptionContainer]}
							>
								<Text
									style={[
										styles.periodOption,
										isMonthly && styles.periodOptionActive,
									]}
								>
									{service.plan.mensal.title}
								</Text>
							</TouchableOpacity>
						</View>

						<View style={{ marginHorizontal: 16 }}>
							{service.plan.diario.subplan.map((subplan, index) => (
								<PlanCard
									key={index}
									title={subplan.title}
									description={subplan.description}
									price={getPrice(subplan.price)}
									activities={subplan.activities}
									tag={subplan.type}
									onPress={() => handlePlanSelection(subplan)}
								/>
							))}
						</View>

						{/* <CarroucelPlan service={service} /> */}

						<View style={styles.divider} />

						<Text style={styles.reviewTitle}>O que dizem deste serviço</Text>
						<View style={styles.overallRating}>
							<Text style={styles.ratingBig}>4.7</Text>
							{renderRating(4.7)}
							<Text style={styles.ratingCount}>De 124 avaliações</Text>
						</View>

						<View style={styles.reviewSection}>
							{visibleReviews.map(review => (
								<View key={review.id} style={styles.reviewItem}>
									<Image
										source={{ uri: review.image }}
										style={styles.userImage}
									/>
									<View style={styles.userInfo}>
										<View style={styles.reviewHeader}>
											<Text style={styles.userName}>{review.name}</Text>
											<Text style={styles.reviewDate}>{review.date}</Text>
										</View>
										{renderRating(review.rating)}
										<Text style={styles.reviewText}>"{review.text}"</Text>
										<View style={styles.reviewFooter}>
											<Pressable style={styles.likeButton}>
												<Ionicons
													name="thumbs-up-outline"
													size={16}
													color={theme.colors.text}
												/>
												<Text style={styles.likeCount}>{review.likes}</Text>
											</Pressable>
										</View>
									</View>
								</View>
							))}

							{!showAllReviews && service.comments.length > 2 && (
								<TouchableOpacity
									type="tertiary"
									style={styles.showMoreButton}
									onPress={() => setShowAllReviews(true)}
								>
									<Text style={styles.showMoreText}>Ver mais avaliações</Text>
									<Ionicons
										name="chevron-down"
										size={16}
										color={theme.colors.primary}
									/>
								</TouchableOpacity>
							)}
						</View>
					</View>
				</Animated.ScrollView>

				{showRatingModal && (
					<ModalMessage
						showLogoutModal={showRatingModal}
						setShowLogoutModal={setShowRatingModal}
						handleOk={() => setShowRatingModal(false)}
						textButton="Enviar"
						modalTitle="Avalie este serviço"
						modalIcon="star"
						cancelButton={true}
					>
						<View style={styles.ratingModalContent}>
							{renderUserRatingStars()}
						</View>
					</ModalMessage>
				)}

				{showCommentModal && (
					<ModalMessage
						showLogoutModal={showCommentModal}
						setShowLogoutModal={setShowCommentModal}
						handleOk={handleCommentSubmit}
						textButton="Enviar"
						modalTitle="Deixe seu comentário"
						modalIcon="chatbox"
						cancelButton={true}
					>
						<View style={styles.commentModalContent}>
							<TextInput
								style={styles.commentInput}
								placeholder="Escreva seu comentário aqui..."
								placeholderTextColor="#999"
								multiline
								value={commentText}
								onChangeText={setCommentText}
							/>
						</View>
					</ModalMessage>
				)}
			</View>
		</>
	)
}

const useStyles = (theme: Theme) =>
	StyleSheet.create({
		container: {
			flex: 1,
			backgroundColor: theme.colors.background,
			position: 'relative',
		},
		stickyHeader: {
			position: 'absolute',
			top: 0,
			left: 0,
			right: 0,
			backgroundColor: theme.colors.background,
			zIndex: 100,
			flexDirection: 'row',
			alignItems: 'center',
			paddingHorizontal: 16,
			borderBottomWidth: 1,
			borderBottomColor: theme.colors.border,
		},
		backButtonSticky: {
			height: 40,
			width: 40,
			borderRadius: 20,
			alignItems: 'center',
			justifyContent: 'center',
		},
		stickyTitle: {
			fontSize: theme.size.sm,
			fontFamily: theme.fonts.medium.fontFamily,
			color: theme.colors.text,
			marginLeft: 10,
			flex: 1,
		},
		imageContainer: {
			position: 'relative',
			overflow: 'hidden',
		},
		headerImage: {
			width: '100%',
			height: HEADER_HEIGHT,
		},
		gradient: {
			position: 'absolute',
			left: 0,
			right: 0,
			top: 0,
			height: HEADER_HEIGHT,
		},
		imageOverlay: {
			position: 'absolute',
			bottom: 20,
			left: 16,
			right: 16,
		},
		mainContent: {
			backgroundColor: theme.colors.background,
			marginTop: -10,
			paddingTop: 20,
		},
		serviceTitle: {
			fontSize: theme.size.lg,
			fontFamily: theme.fonts.bold.fontFamily,
			color: 'white',
			textShadowColor: 'rgba(0, 0, 0, 0.75)',
			textShadowOffset: { width: -1, height: 1 },
		},
		ratingRow: {
			flexDirection: 'row',
			alignItems: 'center',
		},
		ratingText: {
			color: theme.colors.text,
			marginLeft: 6,
			fontFamily: theme.fonts.regular.fontFamily,
			fontSize: theme.size.xs,
			textShadowColor: 'rgba(0, 0, 0, 0.75)',
			textShadowOffset: { width: -1, height: 1 },
			textShadowRadius: 10,
		},
		testimonialRatingSmall: {
			flexDirection: 'row',
			alignItems: 'center',
			backgroundColor: 'rgba(245, 194, 26, 0.1)',
			borderColor: '#F5C21A',
			borderWidth: 1,
			paddingHorizontal: 8,
			paddingVertical: 2,
			borderRadius: 20,
		},
		testimonialRatingText: {
			fontSize: theme.size.xs,
			fontFamily: theme.fonts.regular.fontFamily,
			color: theme.colors.text,
			marginLeft: 4,
		},
		infoCard: {
			marginHorizontal: 16,
			marginTop: 16,
			padding: 16,
			borderRadius: 12,
			elevation: 2,
			borderWidth: 1,
			borderColor: theme.colors.tint,
			backgroundColor: theme.colors.card,
			shadowOffset: { width: 0, height: 1 },
			shadowOpacity: 0.1,
			shadowRadius: 1,
		},
		descriptionTitle: {
			fontSize: theme.size.base,
			fontFamily: theme.fonts.semibold.fontFamily,
			color: theme.colors.text,
			marginBottom: 8,
		},
		description: {
			fontSize: theme.size.xsB,
			fontFamily: theme.fonts.regular.fontFamily,
			color: theme.colors.text,
			lineHeight: 20,
		},
		statsContainer: {
			flexDirection: 'row',
			justifyContent: 'space-between',
			marginTop: 16,
			paddingTop: 16,
			borderTopWidth: 1,
			borderTopColor: theme.colors.border,
		},
		statItem: {
			alignItems: 'center',
			flex: 1,
		},
		statValue: {
			fontSize: theme.size.sm,
			fontFamily: theme.fonts.bold.fontFamily,
			color: theme.colors.text,
			marginTop: 4,
		},
		statLabel: {
			fontSize: theme.size.xs,
			fontFamily: theme.fonts.regular.fontFamily,
			color: theme.colors.text,
		},
		sectionTitle: {
			fontSize: theme.size.base,
			fontFamily: theme.fonts.semibold.fontFamily,
			color: theme.colors.text,
			marginHorizontal: 16,
			//marginTop: 24,
			marginBottom: 12,
		},
		benefitsSection: {
			gap: 12,
			marginHorizontal: 16,
			padding: 16,
			borderRadius: 12,
			borderColor: theme.colors.tint,
			backgroundColor: theme.colors.card,
			shadowOffset: { width: 0, height: 1 },
			shadowOpacity: 0.1,
			shadowRadius: 1,
			borderWidth: 1,
		},
		benefitItem: {
			flexDirection: 'row',
			alignItems: 'center',
		},
		benefitText: {
			fontSize: theme.size.xsB,
			fontFamily: theme.fonts.medium.fontFamily,
			color: theme.colors.text,
			marginLeft: 8,
			flex: 1,
		},
		periodSelector: {
			flexDirection: 'row',
			justifyContent: 'center',
			alignItems: 'center',
			marginBottom: 20,
			paddingHorizontal: 16,
		},
		periodOptionContainer: {
			paddingHorizontal: 24,
		},
		periodOption: {
			paddingVertical: 4,
			fontSize: theme.size.sm,
			fontFamily: theme.fonts.bold.fontFamily,
			color: theme.colors.muted,
		},
		periodOptionActive: {
			color: theme.colors.primary,
			borderBottomWidth: 2,
			borderBottomColor: theme.colors.primary,
		},
		backButton: {
			position: 'absolute',
			top: 50,
			left: 16,
			height: 40,
			width: 40,
			borderRadius: 20,
			backgroundColor: 'rgba(0,0,0,0.3)',
			alignItems: 'center',
			justifyContent: 'center',
			zIndex: 10,
		},
		divider: {
			height: 8,
			backgroundColor: theme.colors.border,
			marginVertical: 16,
		},
		reviewSection: {
			marginHorizontal: 16,
			marginTop: 8,
			marginBottom: 24,
			padding: 16,

			borderRadius: 12,
			elevation: 3,
			borderWidth: 1,
			borderColor: theme.colors.tint,
			backgroundColor: theme.colors.card,
			shadowOffset: { width: 0, height: 1 },
			shadowOpacity: 0.1,
			shadowRadius: 1,
		},
		reviewTitle: {
			fontSize: theme.size.base,
			fontFamily: theme.fonts.bold.fontFamily,
			color: theme.colors.text,
			marginBottom: 4,
			textAlign: 'center',
		},
		overallRating: {
			alignItems: 'center',
			marginBottom: 16,
		},
		ratingBig: {
			fontSize: 36,
			fontFamily: theme.fonts.bold.fontFamily,
			color: theme.colors.text,
		},
		ratingCount: {
			fontSize: theme.size.xs,
			fontFamily: theme.fonts.regular.fontFamily,
			color: theme.colors.text,
			marginTop: 4,
		},
		reviewItem: {
			flexDirection: 'row',
			marginBottom: 16,
			paddingBottom: 16,
			borderBottomWidth: 1,
			borderBottomColor: theme.colors.border,
		},
		reviewHeader: {
			flexDirection: 'row',
			justifyContent: 'space-between',
			alignItems: 'center',
		},
		reviewDate: {
			fontSize: theme.size.xs,
			fontFamily: theme.fonts.regular.fontFamily,
			color: theme.colors.text,
		},
		userImage: {
			width: 40,
			height: 40,
			borderRadius: 20,
			marginRight: 12,
		},
		userInfo: {
			flex: 1,
		},
		userName: {
			fontSize: theme.size.sm,
			fontFamily: theme.fonts.bold.fontFamily,
			color: theme.colors.text,
			marginBottom: 4,
		},
		starContainer: {
			flexDirection: 'row',
			marginBottom: 4,
		},
		reviewText: {
			fontSize: theme.size.xsB,
			fontFamily: theme.fonts.regular.fontFamily,
			color: theme.colors.text,
			lineHeight: 18,
		},
		reviewFooter: {
			flexDirection: 'row',
			justifyContent: 'flex-end',
			marginTop: 8,
		},
		likeButton: {
			flexDirection: 'row',
			alignItems: 'center',
			padding: 4,
		},
		likeCount: {
			fontSize: theme.size.xs,
			fontFamily: theme.fonts.regular.fontFamily,
			color: theme.colors.text,
			marginLeft: 4,
		},
		showMoreButton: {
			flexDirection: 'row',
			alignItems: 'center',
			justifyContent: 'center',
			padding: 8,
			marginTop: 8,
		},
		showMoreText: {
			fontSize: theme.size.xsB,
			fontFamily: theme.fonts.medium.fontFamily,
			color: theme.colors.primary,
			marginRight: 4,
		},

		engagementContainer: {
			flexDirection: 'row',
			justifyContent: 'space-around',
			paddingVertical: 5,
			marginHorizontal: 16,
			backgroundColor: theme.colors.card,
			borderRadius: 12,
			elevation: 2,
			borderWidth: 1,
			borderColor: theme.colors.tint,
			//shadowColor: 'rgba(0, 0, 0, 0.53)',
			shadowOffset: { width: 0, height: 1 },
			shadowOpacity: 0.1,
			shadowRadius: 1,
		},
		engagementButton: {
			flexDirection: 'column',
			alignItems: 'center',
			padding: 8,
		},
		engagementText: {
			fontSize: theme.size.xs,
			fontFamily: theme.fonts.medium.fontFamily,
			color: theme.colors.text,
			marginTop: 6,
		},
		userRatingContainer: {
			flexDirection: 'row',
			justifyContent: 'center',
			alignItems: 'center',
			paddingVertical: 16,
		},
		userRatingStar: {
			padding: 8,
		},
		ratingModalContent: {
			paddingVertical: 8,
		},
		commentModalContent: {
			paddingVertical: 16,
			paddingHorizontal: 8,
		},
		commentInput: {
			borderWidth: 1,
			borderColor: theme.colors.border,
			borderRadius: 8,
			padding: 12,
			minHeight: 120,
			textAlignVertical: 'top',
			fontSize: theme.size.sm,
			fontFamily: theme.fonts.regular.fontFamily,
			color: theme.colors.text,
		},
	})
