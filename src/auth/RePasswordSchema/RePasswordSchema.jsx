import * as zod from "zod"


 export const schema = zod.object({




          password: zod.string().nonempty('password is required')
          .regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, 'password is invailid'),
          newPassword: zod.string().nonempty('New-password is required')
          .regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, 'New-password is invailid'),

          
        })