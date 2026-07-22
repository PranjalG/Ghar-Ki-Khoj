import { Component, OnInit, Input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { CompareService } from 'app/compare/compare.service';
import RentalG from 'app/models/rental';
import UsersF from 'app/models/usersf';

@Component({
  selector: 'app-rental-item',
  templateUrl: './rental-item.component.html',
  styleUrls: ['./rental-item.component.css']
})
export class RentalItemComponent implements OnInit{
  @Input() index: number;

  @Input() newElement = new RentalG;

  userDBId : string;
  usersf;
  userData;

  constructor(private compareService: CompareService,
              private router: Router,
              private route: ActivatedRoute) {}

  userFavs : UsersF;
  
  unlikeEmoji = '\u{1F90D}';
  likeEmoji = '\u{1F9E1}';

  emoji = this.unlikeEmoji;

  cardSelected = false;

  onClickHeart(){
    this.cardSelected = !this.cardSelected;
    
    if(this.cardSelected) {
      this.userFavs.favourite_rentals.push(this.newElement._id.toString());
      this.usersf = {
        "user_email" : this.userData.email,
        "favourite_rentals" : this.userFavs.favourite_rentals
      }
      this.compareService.addUserF(this.userFavs._id.toString(), this.usersf).subscribe((userfavRental)=>{
        console.log(userfavRental);
        this.router.navigate(['/rental-spaces/'+this.newElement._id.toString()], {relativeTo: this.route});
      });
    }
    else {
      var h = this.userFavs.favourite_rentals.indexOf(this.newElement._id.toString());
      console.log(h);
      this.userFavs.favourite_rentals.splice(h ,1);
      this.usersf = {
        "user_email" : this.userData.email,
        "favourite_rentals" : this.userFavs.favourite_rentals
      }
      this.compareService.removeUserF(this.userFavs._id.toString(), this.usersf).subscribe((userfavRental)=>{
        console.log(userfavRental);
        this.router.navigate(['/rental-spaces/'+this.newElement._id.toString()], {relativeTo: this.route});
      });
    }
  }

  ngOnInit(): void {
    this.userData = JSON.parse(localStorage.getItem('userData'));
    this.compareService.getUserF(this.userData.email).subscribe(
      (userfData) => {
        this.userFavs = userfData[0];
        for (let index = 0; index < this.userFavs.favourite_rentals.length; index++) {
          if (this.newElement._id.toString() == this.userFavs.favourite_rentals[index]) {
            this.cardSelected = true;
          }
        }
      }
    );
  }
}
