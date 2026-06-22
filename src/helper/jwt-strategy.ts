import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import passport from "passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { ignoreElements } from "rxjs";

type Payload = {
    id: number;
    email: string;
    role: string;
}

@Injectable()
export class JWTStrategy extends PassportStrategy(Strategy) {
    constructor(private config: ConfigService) {
        super({
            ignoreExpiration: false, //token punya masa expired
            secretOrKey: config.get<string>("secret-key") || "secret-key", //mendenifisikan secret key dari env
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken() // mengambil token dari header
        })
    }
    async validate(payload: Payload) { // memberikan data identitas user saat token di validasi
        return payload  

    
    }
}