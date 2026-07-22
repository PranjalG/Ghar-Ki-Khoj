import { Injectable } from '@angular/core';

import { WebService } from 'app/shared/web.service';

@Injectable()
export class CompareService {

    constructor(private webService: WebService) {}

    //READ

    getUserF(emailId: string) {
      return this.webService.get('userfavs/'+emailId);
    }

    // CREATE

    addUserF(userEmail: string, obj: JSON) {
      return this.webService.put('userfavs/' + userEmail, obj);
    }

    // Delete

    removeUserF(userEmail: string, obj: JSON) {
      return this.webService.put('userfavs/' + userEmail, obj);
    }

    // UPDATE

    setParameters(userEmail: string, userParamters: {}){
      return this.webService.put('users/' + userEmail, userParamters);
    }

}