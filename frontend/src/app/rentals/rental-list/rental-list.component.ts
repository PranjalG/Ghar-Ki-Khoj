import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { Subscription } from 'rxjs/Subscription';

import RentalG from 'app/models/rental';
import { RentalService } from '../rental.service';

@Component({
  selector: 'app-rental-list',
  templateUrl: './rental-list.component.html'
})
export class RentalListComponent implements OnInit, OnDestroy {
  rentalsG : RentalG[] = [];
  subscription : Subscription;
  id: string;
  filterOptionsVisible = false;

  magnifyingGlass= '\u{1F50D}';
  plusEmoji = '\u2795';

  upArrow = '\u2191';
  downArrow = '\u2193';

  userInput : string = '';
  distance = 8;
  rent = 15;

  filterForm: FormGroup = new FormGroup({
    type : new FormControl(''),
    btype : new FormControl(''),
    famPref : new FormControl(''),
    foodPref : new FormControl(''),
    distMark : new FormControl(8),
    rentMark : new FormControl(15000)
  });

  constructor(private rentalService: RentalService,
              private router: Router,
              private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.subscription = this.rentalService.rentalsChangedNew.subscribe(
      (rentals: RentalG[]) => {
        this.rentalsG = rentals;
      }
    );
  
    this.rentalService.getLists().subscribe(
      (rentalsG: RentalG[]) => {
        this.rentalsG = rentalsG;
      } 
    );
  }

  onSearchAddress() {
    this.router.navigate(['search'], {relativeTo: this.route});
    this.rentalService.getListAddressFilter(this.userInput).subscribe(
      (rentals:RentalG[]) => {
        this.rentalsG = rentals;
      }
    );
   }

   onAddNewSpace() {
    this.router.navigate(['new'], {relativeTo: this.route});
   }

  onFilters() {
    this.filterOptionsVisible = !this.filterOptionsVisible;
    this.router.navigate(['/rental-spaces'], {relativeTo: this.route});
  }

  onTypeChange(value){
    if(value == "Other") {
      value = 'st';
      this.filterForm.value.type = value
    }
    else this.filterForm.value.type = value;
 }

  onBtypeChange(value){
   this.filterForm.value.btype = value.substring(0, 1);
  }

  onFamilyPrefChange(value){
    this.filterForm.value.famPref = value;
  }

  onFoodPrefChange(value){
    this.filterForm.value.foodPref = value;
  }

  onDistChange(value) {
    this.distance = value;
    this.filterForm.value.distMark = +value;
  }

  onRentChange(value) {
    this.rent = value;
    this.filterForm.value.rentMark = (+value)*1000;
  }

  onSubmitFilters() {
    this.router.navigate(['filter'], {relativeTo: this.route});
    return this.rentalService.getListFiltered(this.filterForm.value).subscribe(
      (rentalsG: RentalG[]) => {
        this.rentalsG = rentalsG;
      }
    );
  }
  
  ngOnDestroy () {
    this.subscription.unsubscribe();
   }
}
