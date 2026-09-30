import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import tw from 'twrnc';
import { Ionicons } from '@expo/vector-icons';

export default function CarsScreen({ navigation }: any) {
  const cars = [
    { id: 1, make: 'تويوتا', model: 'كامري', year: '2023', plate: 'أ ب ج 1234', isDefault: true },
    { id: 2, make: 'هوندا', model: 'أكورد', year: '2020', plate: 'س ص ع 9876', isDefault: false },
  ];

  return (
    <View style={tw`flex-1 bg-slate-900 p-6 pt-16`}>
      <View style={tw`flex-row justify-between items-center mb-6`}>
        <Text style={tw`text-white text-3xl font-bold`}>مركباتي</Text>
        <TouchableOpacity style={tw`bg-sky-400 w-10 h-10 rounded-full items-center justify-center`}>
          <Ionicons name="add" size={24} color="#0f172a" />
        </TouchableOpacity>
      </View>
      
      <ScrollView>
        {cars.map(car => (
          <TouchableOpacity 
            key={car.id} 
            style={tw`bg-slate-800 p-5 rounded-2xl mb-4 border ${car.isDefault ? 'border-sky-400' : 'border-slate-700'} flex-row justify-between items-center`}
            onPress={() => navigation.navigate('CarDetails', { car })}
          >
            <View style={tw`flex-row items-center`}>
              <View style={tw`bg-slate-700 p-3 rounded-xl mr-4`}>
                <Ionicons name="car-sport" size={30} color={car.isDefault ? '#38bdf8' : '#cbd5e1'} />
              </View>
              <View>
                <Text style={tw`text-white font-bold text-lg mb-1`}>{car.make} {car.model}</Text>
                <Text style={tw`text-slate-400`}>لوحة: {car.plate} | {car.year}</Text>
              </View>
            </View>
            
            <Ionicons name="chevron-forward" size={24} color="#64748b" />
          </TouchableOpacity>
        ))}

        <View style={tw`bg-slate-800 p-5 rounded-2xl mt-4 border border-dashed border-slate-600 items-center`}>
          <Ionicons name="star" size={24} color="#fbbf24" mb={2} />
          <Text style={tw`text-slate-300 text-center mb-2`}>النسخة المجانية تدعم سيارة واحدة.</Text>
          <Text style={tw`text-sky-400 font-bold`}>رقي حسابك لإضافة المزيد من السيارات</Text>
        </View>
      </ScrollView>
    </View>
  );
}
