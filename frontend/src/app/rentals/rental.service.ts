import { EventEmitter, Injectable } from "@angular/core";

import { Subject } from "rxjs/Subject";

import { WebService } from "app/shared/web.service";
import RentalG from "app/models/rental";

@Injectable()
export class RentalService {

    rentals: RentalG[] = [];
    newRental: {};
    obj: {}

    rentalsChangedNew = new Subject<RentalG[]>();
    rentalSelectedNew = new EventEmitter<RentalG>();

    constructor(private webService: WebService) {
        this.rentalsChangedNew.subscribe((value) => {
            this.rentals = value;
        });
    }

    //Create

    addNewRental(obj: JSON) {
        return this.webService.post('rentals', obj );
    }

    //Read
    
    getLists() {
        return this.webService.get('rentals');
    }

    getList(id: string) {
        return this.webService.get('rentals/'+id);
    }

    getListAddressFilter(address: string) {
        this.obj = {"address": address}
        return this.webService.post('rentals/address', this.obj);
    }

    getListFiltered(obj: JSON) {
        return this.webService.post('rentals/filtered', obj );
    }

    //Update

    updateList(id: string, receivedRental: JSON) {
        return this.webService.put('rentals/'+id, receivedRental);
    }

    // Delete

    deleteRental(id: string) {
        return this.webService.delete('rentals/'+id);
    }
 
}