import { Payment } from './giao-dien-dat-ve/payment/payment';
import {  PassengerInfo } from './giao-dien-dat-ve/passenger-info/passenger-info';
import { Routes } from '@angular/router';
import { GiaoDienDatVe } from './giao-dien-dat-ve/giao-dien-dat-ve';
import { LogIn } from './log-in/log-in';
import { SignIn } from './sign-in/sign-in';
import { Callback } from './callback/callback';
import { Admin } from './admin/admin';
import { Flights } from './admin/pages/flights/flights';
import { Users } from './admin/pages/users/users';
import { Orders } from './admin/pages/orders/orders';
import { Reports } from './admin/pages/reports/reports';
import { Settings } from './admin/pages/settings/settings';
import { Dashboard } from './admin/pages/dashboard/dashboard';
import { Addflights } from './admin/pages/flights/addflights/addflights';
import { FlightSearch } from './giao-dien-dat-ve/flight-search/flight-search';
import { Component } from '@angular/core';
import { PassengerService } from './giao-dien-dat-ve/passenger-service/passenger-service';
import { SeatApiService } from './giao-dien-dat-ve/passenger-service/seat-selection/SeatApiService';
import { SeatSelection } from './giao-dien-dat-ve/passenger-service/seat-selection/seat-selection';
import { AddService } from './admin/pages/add-service/add-service';
import { Meal } from './admin/pages/add-service/meal/meal';
import { Luggage } from './admin/pages/add-service/luggage/luggage';
import { Insurance } from './admin/pages/add-service/insurance/insurance';
import { BaggageSelection } from './giao-dien-dat-ve/passenger-service/baggage-selection/baggage-selection';
import { ListDestination } from './giao-dien-dat-ve/list-destination/list-destination';
import { BookingHistory } from './giao-dien-dat-ve/booking-history/booking-history';
import { CheckinOnline } from './giao-dien-dat-ve/checkin-online/checkin-online';
export const routes: Routes = [

  { path: '', redirectTo: 'home', pathMatch: 'full' },

  { path: 'home', component: GiaoDienDatVe },
  { path: 'login', component: LogIn },
  { path: 'signup', component: SignIn },
  { path: 'oauth2-success', component: Callback },
{
  path: 'admin',
  component: Admin,
  children: [

    // { path: '', redirectTo: 'flights', pathMatch: 'full' },
{ path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    { path: 'dashboard', component: Dashboard },
    { path: 'flights', component: Flights },
    { path: 'flights/add', component: Addflights },
{ path: 'flights/edit/:id', component: Addflights },

    {
      path: 'flights/add',
      component: AddService,
      children: [
        { path: 'meal', component: Meal },
        { path: 'luggage', component: Luggage },
        { path: 'insurance', component: Insurance }
      ]
    },

    { path: 'users', component: Users },
    { path: 'orders', component: Orders },
    { path: 'reports', component: Reports },
    { path: 'settings', component: Settings }

  ]
},
  // ================= USER SIDE =================
  { path: 'flight-search', component: FlightSearch },
  { path: 'passenger', component: PassengerInfo },


  { path: 'passenger-services', component: PassengerService },
{
  path: 'list-destination', component: ListDestination},
  { path: 'seat-selection', component: SeatSelection },
{ path: 'baggage-selection', component: BaggageSelection },
{path: 'payment',component:Payment},
{path:'booking-history',component:BookingHistory},
{path:'checkin',component:CheckinOnline},
  { path: '**', redirectTo: 'home' }

];
