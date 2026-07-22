import { Component, OnInit } from '@angular/core';
import { Rental } from '../rental.model';
import { RentalService } from '../rental.service';
import { ActivatedRoute, Params, Router } from '@angular/router';
import RentalG from 'app/models/rental';

@Component({
  selector: 'app-rental-detail',
  templateUrl: './rental-detail.component.html'
})
export class RentalDetailComponent implements OnInit{
  rental: Rental;
  rentalG: RentalG = new RentalG;

  rentalId: string;

  currentUser = false;

  // plusEmoji = '\u{1F3AF}';
  pencilEmoji = '\u{1F4DD}';

  constructor(private rentalService: RentalService,
              private route: ActivatedRoute,
              private router: Router) {}
  
  ngOnInit(): void {
    const userData = JSON.parse(localStorage.getItem('userData')); 

    this.route.params.subscribe(
      (params: Params) => {
        this.rentalId = params['rentalId'];
        this.rentalService.getList(this.rentalId).subscribe(
          (rental: RentalG[]) => {
            this.rentalG = rental[0];
            this.currentUser = (this.rentalG.created_by == userData.email);
          } 
        );
      }
    );
  }

  onEditRental() {
    this.router.navigate(['../', this.rentalId, 'edit'], {relativeTo: this.route});
  }

  onDeleteRental() {
    this.rentalService.deleteRental(this.rentalId).subscribe(
      (rental: RentalG) => {
        this.rentalG = rental;
      } 
    );
    this.router.navigate(['./rental-spaces']);
  }
  
}