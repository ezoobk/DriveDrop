import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch } from 'react-native';
import tw from 'twrnc';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen({ navigation }: any) {
  // Mock User Data
  const user = {
    name: 'أحمد السائق',
    phone: '+966 50 123 4567',
    plan: 'مجاني', // or 'مدفوع'
    carsLimit: 1,
    currentCars: 1,
  };

  return (
    <View style={tw`flex-1 bg-slate-900 pt-16`}>
      <View style={tw`px-6 mb-6 flex-row justify-between items-center`}>
        <Text style={tw`text-white text-3xl font-bold`}>حسابي</Text>
        <TouchableOpacity style={tw`bg-slate-800 p-2 rounded-full`}>
          <Ionicons name="settings-outline" size={24} color="#38bdf8" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={tw`px-6 pb-10`}>
        {/* User Card */}
        <View style={tw`bg-slate-800 p-6 rounded-3xl mb-6 border border-slate-700 items-center`}>
          <View style={tw`bg-slate-700 w-20 h-20 rounded-full items-center justify-center mb-4 border-2 border-sky-400`}>
            <Ionicons name="person" size={40} color="#cbd5e1" />
          </View>
          <Text style={tw`text-white text-2xl font-bold mb-1`}>{user.name}</Text>
          <Text style={tw`text-slate-400 mb-4`}>{user.phone}</Text>
          
          <TouchableOpacity style={tw`bg-slate-700 py-2 px-6 rounded-full`}>
            <Text style={tw`text-white font-bold`}>تعديل البيانات</Text>
          </TouchableOpacity>
        </View>

        {/* Current Plan */}
        <Text style={tw`text-white text-xl font-bold mb-4 mt-2`}>الباقة الحالية</Text>
        <View style={tw`bg-slate-800 p-6 rounded-3xl mb-6 border border-slate-700`}>
          <View style={tw`flex-row justify-between items-center mb-4`}>
            <Text style={tw`text-white font-bold text-lg`}>باقة الأساسية ({user.plan})</Text>
            <Ionicons name="shield-checkmark" size={24} color="#38bdf8" />
          </View>
          <Text style={tw`text-slate-400 mb-2`}>• سيارة واحدة فقط ({user.currentCars}/{user.carsLimit})</Text>
          <Text style={tw`text-slate-400 mb-2`}>• ٣ تذكيرات مخصصة</Text>
          <Text style={tw`text-slate-400 mb-4`}>• حفظ سجل صيانة محدود</Text>
          
          {user.plan === 'مجاني' && (
            <View style={tw`w-full h-2 bg-slate-700 rounded-full mt-2 mb-2`}>
              <View style={tw`w-full h-2 bg-sky-400 rounded-full`} />
            </View>
          )}
        </View>

        {/* Upgrade Plan (Premium) */}
        <Text style={tw`text-white text-xl font-bold mb-4 mt-2`}>خطط الترقية</Text>
        <View style={tw`bg-gradient-to-r from-sky-900 to-slate-800 p-6 rounded-3xl mb-6 border border-sky-400 shadow-lg shadow-sky-900`}>
          <View style={tw`flex-row justify-between items-center mb-2`}>
            <Text style={tw`text-white font-bold text-2xl`}>برو (Pro) 🚀</Text>
            <Text style={tw`text-sky-400 font-bold text-lg`}>١٥ دينار ليبي / شهر</Text>
          </View>
          <Text style={tw`text-slate-300 mb-4 text-sm`}>احصل على التجربة الكاملة لحماية سياراتك بكل ذكاء.</Text>
          
          <View style={tw`mb-2 flex-row items-center`}>
            <Ionicons name="checkmark-circle" size={20} color="#38bdf8" style={tw`mr-2`} />
            <Text style={tw`text-white`}>عدد لامحدود من السيارات</Text>
          </View>
          <View style={tw`mb-2 flex-row items-center`}>
            <Ionicons name="checkmark-circle" size={20} color="#38bdf8" style={tw`mr-2`} />
            <Text style={tw`text-white`}>تذكيرات لا محدودة</Text>
          </View>
          <View style={tw`mb-2 flex-row items-center`}>
            <Ionicons name="checkmark-circle" size={20} color="#38bdf8" style={tw`mr-2`} />
            <Text style={tw`text-white`}>دعم أجهزة التتبع (GPS & OBD) مستقبلاً</Text>
          </View>
          <View style={tw`mb-6 flex-row items-center`}>
            <Ionicons name="checkmark-circle" size={20} color="#38bdf8" style={tw`mr-2`} />
            <Text style={tw`text-white`}>إشعارات متقدمة وتقارير شهرية</Text>
          </View>

          <TouchableOpacity style={tw`bg-sky-400 py-4 rounded-xl items-center`}>
            <Text style={tw`text-slate-900 font-bold text-lg`}>اشترك الآن</Text>
          </TouchableOpacity>
        </View>

        {/* App Settings */}
        <Text style={tw`text-white text-xl font-bold mb-4 mt-2`}>الإعدادات العامة</Text>
        <View style={tw`bg-slate-800 rounded-3xl border border-slate-700 overflow-hidden`}>
          <TouchableOpacity style={tw`flex-row justify-between items-center p-5 border-b border-slate-700`}>
            <View style={tw`flex-row items-center`}>
              <Ionicons name="notifications-outline" size={24} color="#cbd5e1" style={tw`mr-4`} />
              <Text style={tw`text-white text-lg`}>الإشعارات</Text>
            </View>
            <Switch value={true} trackColor={{ true: '#38bdf8', false: '#334155' }} />
          </TouchableOpacity>
          <TouchableOpacity style={tw`flex-row justify-between items-center p-5 border-b border-slate-700`}>
            <View style={tw`flex-row items-center`}>
              <Ionicons name="moon-outline" size={24} color="#cbd5e1" style={tw`mr-4`} />
              <Text style={tw`text-white text-lg`}>المظهر الداكن</Text>
            </View>
            <Switch value={true} trackColor={{ true: '#38bdf8', false: '#334155' }} />
          </TouchableOpacity>
          <TouchableOpacity 
            style={tw`flex-row justify-between items-center p-5`}
            onPress={() => navigation.replace('Login')}
          >
            <View style={tw`flex-row items-center`}>
              <Ionicons name="log-out-outline" size={24} color="#f87171" style={tw`mr-4`} />
              <Text style={tw`text-red-400 text-lg font-bold`}>تسجيل الخروج</Text>
            </View>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </View>
  );
}
