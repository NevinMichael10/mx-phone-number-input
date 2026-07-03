import { ReactElement, useEffect, useState } from "react";
import {
    Animated,
    Dimensions,
    FlatList,
    KeyboardAvoidingView,
    Modal,
    Platform,
    SafeAreaView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
    ViewStyle,
    TextStyle
} from "react-native";
import { Country } from "./countries";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");

export interface CountryPickerStyle {
    modalOverlay?: ViewStyle;
    modalContainer?: ViewStyle;
    bottomSheetContainer?: ViewStyle;
    modalHeader?: ViewStyle;
    modalTitle?: TextStyle;
    closeButton?: ViewStyle;
    closeButtonText?: TextStyle;
    searchContainer?: ViewStyle;
    searchInput?: TextStyle;
    listContainer?: ViewStyle;
    countryItem?: ViewStyle;
    countryItemText?: TextStyle;
    countryItemName?: TextStyle;
    countryItemCode?: TextStyle;
    countryItemFlag?: TextStyle;
    selectedCountryItem?: ViewStyle;
}

interface CountryPickerProps {
    visible: boolean;
    onClose: () => void;
    onSelect: (country: Country) => void;
    selectedCountryIso?: string;
    countries: Country[];
    pickerType: "bottomSheet" | "modal";
    searchPlaceholder?: string;
    style?: CountryPickerStyle;
}

export function CountryPicker({
    visible,
    onClose,
    onSelect,
    selectedCountryIso,
    countries,
    pickerType,
    searchPlaceholder = "Search country or dial code...",
    style = {}
}: CountryPickerProps): ReactElement | null {
    const [searchQuery, setSearchQuery] = useState("");
    const [modalVisible, setModalVisible] = useState(false);

    // Animations
    const [fadeAnim] = useState(() => new Animated.Value(0));
    const [slideAnim] = useState(() => new Animated.Value(SCREEN_HEIGHT));

    useEffect(() => {
        if (visible) {
            requestAnimationFrame(() => {
                setModalVisible(true);
                setSearchQuery(""); // Clear search when opening
            });
            Animated.parallel([
                Animated.timing(fadeAnim, {
                    toValue: 1,
                    duration: 250,
                    useNativeDriver: true
                }),
                Animated.timing(slideAnim, {
                    toValue: 0,
                    duration: 250,
                    useNativeDriver: true
                })
            ]).start();
        } else {
            Animated.parallel([
                Animated.timing(fadeAnim, {
                    toValue: 0,
                    duration: 200,
                    useNativeDriver: true
                }),
                Animated.timing(slideAnim, {
                    toValue: SCREEN_HEIGHT,
                    duration: 200,
                    useNativeDriver: true
                })
            ]).start(() => {
                setModalVisible(false);
            });
        }
    }, [visible, fadeAnim, slideAnim]);

    const handleClose = (): void => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 0,
                duration: 200,
                useNativeDriver: true
            }),
            Animated.timing(slideAnim, {
                toValue: SCREEN_HEIGHT,
                duration: 200,
                useNativeDriver: true
            })
        ]).start(() => {
            setModalVisible(false);
            onClose();
        });
    };

    const handleSelect = (country: Country): void => {
        onSelect(country);
        handleClose();
    };

    // Filtering logic
    const filteredCountries = countries.filter(
        c =>
            c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.code.includes(searchQuery) ||
            c.iso.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const renderItem = ({ item }: { item: Country }): ReactElement => {
        const isSelected = selectedCountryIso === item.iso;
        return (
            <TouchableOpacity
                style={[
                    styles.countryItem,
                    style.countryItem,
                    isSelected && [styles.selectedCountryItem, style.selectedCountryItem]
                ]}
                onPress={() => handleSelect(item)}
                activeOpacity={0.7}
            >
                <View style={styles.countryItemLeft}>
                    <Text style={[styles.countryItemFlag, style.countryItemFlag]}>{item.flag}</Text>
                    <Text
                        style={[styles.countryItemName, style.countryItemName, isSelected && { fontWeight: "bold" }]}
                        numberOfLines={1}
                    >
                        {item.name}
                    </Text>
                </View>
                <Text style={[styles.countryItemCode, style.countryItemCode]}>{item.code}</Text>
            </TouchableOpacity>
        );
    };

    if (!modalVisible && !visible) {
        return null;
    }

    const isBottomSheet = pickerType === "bottomSheet";

    const containerStyle = isBottomSheet
        ? [styles.bottomSheetContainer, style.bottomSheetContainer]
        : [styles.modalContainer, style.modalContainer];

    const animationStyles = {
        transform: [{ translateY: slideAnim }]
    };

    return (
        <Modal transparent visible={modalVisible} onRequestClose={handleClose} animationType="none">
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
                <View style={styles.modalWrapper}>
                    {/* Backdrop */}
                    <Animated.View style={[styles.modalOverlay, style.modalOverlay, { opacity: fadeAnim }]}>
                        <TouchableOpacity style={styles.backdropButton} activeOpacity={1} onPress={handleClose} />
                    </Animated.View>

                    {/* Sliding Content */}
                    <Animated.View style={[containerStyle, animationStyles]}>
                        <SafeAreaView style={styles.safeArea}>
                            <View style={[styles.modalHeader, style.modalHeader]}>
                                <Text style={[styles.modalTitle, style.modalTitle]}>Select Country</Text>
                                <TouchableOpacity
                                    onPress={handleClose}
                                    style={[styles.closeButton, style.closeButton]}
                                    activeOpacity={0.7}
                                >
                                    <Text style={[styles.closeButtonText, style.closeButtonText]}>✕</Text>
                                </TouchableOpacity>
                            </View>

                            <View style={[styles.searchContainer, style.searchContainer]}>
                                <Text style={styles.searchIcon}>🔍</Text>
                                <TextInput
                                    style={[styles.searchInput, style.searchInput]}
                                    placeholder={searchPlaceholder}
                                    placeholderTextColor="#999"
                                    value={searchQuery}
                                    onChangeText={setSearchQuery}
                                    clearButtonMode="while-editing"
                                    autoCorrect={false}
                                />
                            </View>

                            <View style={[styles.listContainer, style.listContainer]}>
                                <FlatList
                                    data={filteredCountries}
                                    renderItem={renderItem}
                                    keyExtractor={item => item.iso}
                                    initialNumToRender={15}
                                    maxToRenderPerBatch={10}
                                    windowSize={5}
                                    keyboardShouldPersistTaps="handled"
                                    ListEmptyComponent={
                                        <View style={styles.emptyContainer}>
                                            <Text style={styles.emptyText}>No countries found</Text>
                                        </View>
                                    }
                                />
                            </View>
                        </SafeAreaView>
                    </Animated.View>
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
}

const styles = StyleSheet.create({
    modalWrapper: {
        flex: 1,
        justifyContent: "flex-end"
    },
    modalOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: "rgba(0, 0, 0, 0.4)"
    },
    backdropButton: {
        flex: 1
    },
    bottomSheetContainer: {
        backgroundColor: "#FFFFFF",
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        height: SCREEN_HEIGHT * 0.7,
        width: "100%",
        elevation: 5,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: -3 },
        shadowOpacity: 0.1,
        shadowRadius: 5
    },
    modalContainer: {
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        height: SCREEN_HEIGHT * 0.6,
        width: "90%",
        alignSelf: "center",
        marginBottom: "auto",
        marginTop: "auto",
        elevation: 5,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 5
    },
    safeArea: {
        flex: 1
    },
    modalHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#F0F0F0"
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: "#333333"
    },
    closeButton: {
        padding: 4,
        alignItems: "center",
        justifyContent: "center"
    },
    closeButtonText: {
        fontSize: 18,
        fontWeight: "500",
        color: "#666666"
    },
    searchContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#F5F5F5",
        borderRadius: 10,
        marginHorizontal: 16,
        marginVertical: 12,
        paddingHorizontal: 12
    },
    searchIcon: {
        fontSize: 14,
        marginRight: 8,
        color: "#999999"
    },
    searchInput: {
        flex: 1,
        height: 40,
        fontSize: 15,
        color: "#333333",
        paddingVertical: 0
    },
    listContainer: {
        flex: 1
    },
    countryItem: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 20,
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: "#F9F9F9"
    },
    selectedCountryItem: {
        backgroundColor: "#F0F4FF"
    },
    countryItemLeft: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1
    },
    countryItemFlag: {
        fontSize: 22,
        marginRight: 14
    },
    countryItemName: {
        fontSize: 16,
        color: "#333333",
        flex: 1
    },
    countryItemCode: {
        fontSize: 15,
        fontWeight: "500",
        color: "#666666"
    },
    emptyContainer: {
        padding: 40,
        alignItems: "center"
    },
    emptyText: {
        fontSize: 16,
        color: "#999999"
    }
});
