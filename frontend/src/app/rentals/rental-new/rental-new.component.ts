import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { RentalService } from '../rental.service';
import { ActivatedRoute, Router } from '@angular/router';
import RentalG from 'app/models/rental';

@Component({
  selector: 'app-rental-new',
  templateUrl: './rental-new.component.html',
  styleUrls: ['./rental-new.component.css']
})
export class RentalNewComponent {

  rental : RentalG;

  newRentalForm: FormGroup = new FormGroup({
    owner : new FormControl('', Validators.required),
    owner_contact : new FormControl(null, Validators.required),
    distance : new FormControl(null, Validators.required),
    city : new FormControl('', Validators.required),
    type : new FormControl('', Validators.required),
    address : new FormControl('', Validators.required),
    landmark : new FormControl('', Validators.required),
    family_preference : new FormControl('', Validators.required),
    food_preference : new FormControl('', Validators.required),
    expected_availability : new FormControl('', Validators.required),
    refree : new FormControl('', Validators.required),
    refree_contact : new FormControl(null, Validators.required),
    comments : new FormControl('', Validators.required),
    rent : new FormControl('', Validators.required),
    last_update : new FormControl('', Validators.required),
    bedroom_type : new FormControl('', Validators.required),
    image_path : new FormControl('', Validators.required),
    created_by: new FormControl('', Validators.required)
  });

    constructor(private rentalService: RentalService,
                private router: Router,
                private route: ActivatedRoute) {}

    onSubmit() {
      const userData = JSON.parse(localStorage.getItem('userData')); 
      this.newRentalForm.value.created_by = userData.email;
      console.log(this.newRentalForm.value);
      this.rentalService.addNewRental(this.newRentalForm.value).subscribe(
        (rental: RentalG) => {
          this.rental = rental;
          this.router.navigate(['../rental-spaces']);
        } 
      );
    }

    onCancel() {
      this.router.navigate(['../'], {relativeTo: this.route});
    }
}
