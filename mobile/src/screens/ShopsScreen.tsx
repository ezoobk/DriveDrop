import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import tw from 'twrnc';

export default function ShopsScreen() {
  const shops = [
    { id: 1, name: 'ورشة الوفاء للزيوت', rating: 4.8, distance: '2.5 كم', status: 'مفتوح' },
    { id: 2, name: 'مركز العناية السريعة', rating: 4.5, distance: '4.1 كم', status: 'مغلق' },
    { id: 3, name: 'زيوت المحرك الذهبي', rating: 4.9, distance: '5.0 كم', status: 'مفتوح' },
  ];

  return (
    <View style={tw`flex-1 bg-slate-900 p-6 pt-16`}>
      <Text style={tw`text-white text-3xl font-bold mb-6`}>المحلات المعتمدة</Text>
      
      {/* Map placeholder */}
      <View style={tw`bg-slate-800 h-48 rounded-2xl mb-6 items-center justify-center border border-slate-700`}>
        <Text style={tw`text-slate-500`}>خريطة Mapbox ستظهر هنا</Text>
      </View>

      <ScrollView>
        {shops.map(shop => (
          <View key={shop.id} style={tw`bg-slate-800 p-5 rounded-2xl mb-4 border border-slate-700 flex-row justify-between items-center`}>
            <View>
              <Text style={tw`text-white font-bold text-lg mb-1`}>{shop.name}</Text>
              <View style={tw`flex-row items-center`}>
                <Text style={tw`text-yellow-400 mr-2`}>★ {shop.rating}</Text>
                <Text style={tw`text-slate-400`}>• {shop.distance}</Text>
              </View>
            </View>
            <View style={tw`items-end`}>
              <Text style={tw`${shop.status === 'مفتوح' ? 'text-green-400' : 'text-red-400'} font-bold mb-2`}>{shop.status}</Text>
              <TouchableOpacity style={tw`bg-sky-400 px-4 py-2 rounded-full`}>
                <Text style={tw`text-slate-900 font-bold text-xs`}>الاتجاهات</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
