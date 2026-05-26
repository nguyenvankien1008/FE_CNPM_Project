import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import {
  HttpClientTestingModule,
  HttpTestingController
} from '@angular/common/http/testing';
import { FlightPrice } from './FlightPrice';
import { ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { FlightSearch } from './flight-search';

describe('FlightSearch', () => {
  let component: FlightSearch;
  let fixture: ComponentFixture<FlightSearch>;

  beforeEach(() => {
    const changeDetectorRefStub = () => ({ detectChanges: () => ({}) });
    const routerStub = () => ({ navigate: (array, object) => ({}) });
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [FlightSearch],
      providers: [
        { provide: ChangeDetectorRef, useFactory: changeDetectorRefStub },
        { provide: Router, useFactory: routerStub }
      ]
    });
    fixture = TestBed.createComponent(FlightSearch);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`groupedFlights has default value`, () => {
    expect(component.groupedFlights).toEqual([]);
  });

  it(`currentStep has default value`, () => {
    expect(component.currentStep).toEqual(`DEPART`);
  });

  it(`departFlights has default value`, () => {
    expect(component.departFlights).toEqual([]);
  });

  it(`returnFlights has default value`, () => {
    expect(component.returnFlights).toEqual([]);
  });

  it(`totalPrice has default value`, () => {
    expect(component.totalPrice).toEqual(0);
  });

  describe('ngOnInit', () => {
    it('makes expected calls', () => {
      spyOn(component, 'getPrice').and.callThrough();
      spyOn(component, 'selectFlight').and.callThrough();
      spyOn(component, 'onSearch').and.callThrough();
      component.ngOnInit();
      expect(component.getPrice).toHaveBeenCalled();
      expect(component.selectFlight).toHaveBeenCalled();
      expect(component.onSearch).toHaveBeenCalled();
    });
  });

  describe('onSearch', () => {
    it('makes expected calls', () => {
      const httpTestingController = TestBed.inject(HttpTestingController);
      const changeDetectorRefStub: ChangeDetectorRef = fixture.debugElement.injector.get(
        ChangeDetectorRef
      );
      spyOn(component, 'mapFlights').and.callThrough();
      spyOn(changeDetectorRefStub, 'detectChanges').and.callThrough();
      component.onSearch().subscribe(res => {
        expect(res).toEqual();
      });
      expect(component.mapFlights).toHaveBeenCalled();
      const req = httpTestingController.expectOne('HTTP_ROUTE_GOES_HERE');
      expect(req.request.method).toEqual('POST');
      expect(changeDetectorRefStub.detectChanges).toHaveBeenCalled();
      req.flush();
      httpTestingController.verify();
    });
  });

  describe('goToPassengerInfo', () => {
    it('makes expected calls', () => {
      const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(routerStub, 'navigate').and.callThrough();
      component.goToPassengerInfo();
      expect(routerStub.navigate).toHaveBeenCalled();
    });
  });

  describe('goToReturnStep', () => {
    it('makes expected calls', () => {
      spyOn(component, 'goToPassengerInfo').and.callThrough();
      component.goToReturnStep();
      expect(component.goToPassengerInfo).toHaveBeenCalled();
    });
  });
});
