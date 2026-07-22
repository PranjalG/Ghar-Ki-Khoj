import { Injectable } from "@angular/core";
// import { ActivatedRouteSnapshot, RouterStateSnapshot } from "@angular/router";

import { DataStorageService } from "../shared/data-storage.service";
import { RentalService } from "./rental.service";

@Injectable({providedIn: 'root'})

export class RentalsResolverService {
    
    constructor(private dataStorageService: DataStorageService,
                private rentalsService: RentalService) {}

    resolve(
        // route: ActivatedRouteSnapshot, state: RouterStateSnapshot
        ) {
        const rentals = this.rentalsService.getRentals();

        if(rentals.length === 0) {
            return this.dataStorageService.fetchRentals();
        } else return rentals;
    }
}