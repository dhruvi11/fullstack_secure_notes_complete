"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.typeormConfig = void 0;
const user_entity_1 = require("../users/entities/user.entity");
const note_entity_1 = require("../notes/entities/note.entity");
exports.typeormConfig = {
    type: 'mysql',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '3306'),
    username: process.env.DB_USER || 'root',
    password: process.env.DB_PASS || '',
    database: process.env.DB_NAME || 'secure_notes',
    entities: [user_entity_1.User, note_entity_1.Note, __dirname + '/../**/*.entity{.ts,.js}'],
    synchronize: process.env.TYPEORM_SYNC === 'true' || true,
};
//# sourceMappingURL=typeorm.config.js.map