import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, Image, RefreshControl } from 'react-native';
import { useRouter } from 'expo-router';
import { useData, UserData } from '../shared/hooks/useData';
import { SafeAreaView } from 'react-native-safe-area-context';
import { UserX, RefreshCcw, AlertCircle, ChevronRight, RotateCw } from 'lucide-react-native';
import { useState } from 'react';
import { SkeletonItem } from '../shared/components/SkeletonItem';

export default function Dashboard() {
    const { data: users, isLoading, error, refetch, isRefetching } = useData();
    const router = useRouter();
    const [refreshing, setRefreshing] = useState(false);


    const onRefresh = async () => {
        setRefreshing(true);
        await refetch();
        setRefreshing(false);
    };


    const onSync = async () => {
        await refetch();
    };

    if (isLoading && !refreshing) {
        return (
            <SafeAreaView className="flex-1 bg-bg-secondary" edges={['top']}>

                <View className="px-6 py-4 bg-white/80 border-b border-brand-light/30 shadow-sm z-10 mb-2">
                    <View>
                        <Text className="text-3xl font-bold text-brand-dark tracking-tight">Dashboard 🎀</Text>
                        <Text className="text-text-secondary text-xs uppercase tracking-widest font-medium mt-1">Sincronizando...</Text>
                    </View>
                </View>


                <View className="pt-4">
                    {Array.from({ length: 8 }).map((_, index) => (
                        <SkeletonItem key={index} />
                    ))}
                </View>
            </SafeAreaView>
        );
    }


    if (error && !users) {
        return (
            <View className="flex-1 justify-center items-center bg-bg-secondary p-8">
                <View className="w-20 h-20 bg-red-100 rounded-full items-center justify-center mb-6">
                    <AlertCircle size={40} color="#EF4444" />
                </View>
                <Text className="text-brand-dark text-xl font-bold text-center mb-2">Falha na Conexão</Text>
                <Text className="text-text-secondary text-center mb-8 px-4 leading-6">{error.message}</Text>
                <TouchableOpacity
                    onPress={onSync}
                    className="bg-brand-primary px-8 py-4 rounded-full shadow-lg flex-row items-center active:opacity-80"
                >
                    <RotateCw size={20} color="white" style={{ marginRight: 8 }} />
                    <Text className="text-white font-bold text-lg">Tentar Novamente</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const renderItem = ({ item }: { item: UserData }) => (

        <TouchableOpacity
            className="bg-white mx-5 my-2 p-4 rounded-3xl shadow-sm border border-brand-light flex-row items-center"
            onPress={() => router.push({ pathname: '/details/[id]', params: { id: item.id, item: JSON.stringify(item) } })}
            activeOpacity={0.7}
        >

            <View className="w-14 h-14 bg-brand-soft/20 rounded-full items-center justify-center mr-4 border border-brand-light">
                {item.avatar ? (
                    <Image source={{ uri: item.avatar }} className="w-14 h-14 rounded-full" />
                ) : (
                    <Text className="text-brand-primary font-bold text-xl">{item.nome?.charAt(0)}</Text>
                )}
            </View>
            <View className="flex-1">
                <Text className="text-text-primary text-lg font-bold mb-0.5">{item.nome}</Text>
                <Text className="text-text-secondary text-sm" numberOfLines={1}>{item.email}</Text>
            </View>
            <View className="w-8 h-8 rounded-full bg-brand-light/50 items-center justify-center ml-2">
                <ChevronRight size={18} color="#DB7093" />
            </View>
        </TouchableOpacity>

    );

    const ListEmptyComponent = () => (
        <View className="items-center justify-center py-20 px-8">
            <View className="w-24 h-24 bg-gray-50 rounded-full items-center justify-center mb-4">
                <UserX size={48} color="#D1D5DB" />
            </View>
            <Text className="text-text-primary text-xl font-bold mb-2">Nenhum usuário</Text>
            <Text className="text-text-secondary text-center">Não encontramos registros na base de dados criptografada.</Text>
        </View>
    );

    return (
        <SafeAreaView className="flex-1 bg-bg-secondary" edges={['top']}>

            <View className="px-6 py-4 bg-white/80 flex-row justify-between items-center border-b border-brand-light/30 shadow-sm z-10">
                <View>
                    <Text className="text-3xl font-bold text-brand-dark tracking-tight">Dashboard 🎀</Text>
                    <Text className="text-text-secondary text-xs uppercase tracking-widest font-medium mt-1">AES-256-GCM Secure</Text>
                </View>
                <TouchableOpacity
                    onPress={onSync}
                    disabled={isRefetching}
                    className={`w-10 h-10 rounded-full items-center justify-center ${isRefetching ? 'bg-gray-100' : 'bg-brand-primary shadow-md'}`}
                >
                    {isRefetching ? (
                        <ActivityIndicator size="small" color="#DB7093" />
                    ) : (
                        <RefreshCcw size={20} color="white" />
                    )}
                </TouchableOpacity>
            </View>

            <FlatList
                data={users}
                keyExtractor={(item) => String(item.id)}
                renderItem={renderItem}
                contentContainerStyle={{ paddingTop: 16, paddingBottom: 40 }}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        tintColor="#FF69B4"
                        colors={['#FF69B4']}
                    />
                }
                ListEmptyComponent={!isLoading ? ListEmptyComponent : null}
            />
        </SafeAreaView>
    );
}
