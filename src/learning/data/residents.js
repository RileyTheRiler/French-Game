// First resident at each stop appears in the street. Other conversations
// can be reached through the same location or the practice library.
const residents = [
    ['bakery',1,'At the bakery','Order a bread roll and decide whether to add pastries.','Baker','Luc','Mateo'],
    ['cafe_basic',1,'At the café','Order a coffee and pay for it.','Server','Nora','Nora'],
    ['directions',1,'Out for a walk','Find out how to walk to the museum.','Neighbour','Paul','Pablo'],
    ['market_bag',2,'Apples for Lina','Buy a kilo of apples and ask for a bag if you need one.','Fruit seller','Zoé','Rosa'],
    ['pharmacy',2,'At the pharmacy','Describe a headache and ask for help.','Pharmacist','Adam','Andrés'],
    ['restaurant_dinner',2,'Dinner for two','Get a table and order a meal for two.','Server','Jules','Diego'],
    ['train_station',3,'At the ticket window','Choose a departure and get a ticket.','Ticket agent','Inès','Inés'],
    ['making_plans',3,'Weekend plans','Agree on a place and a day to meet a friend.','Friend','Marie','María'],
    ['studio_rights',4,'A change of design','Meet a print deadline while protecting the children’s privacy.','Designer','Sam','Sam'],
    ['apartment_viewing',4,'A place of your own','Check the details of a rental before deciding.','Landlord','Hugo','Hugo'],
    ['last_bus',5,'A ride after the show','Propose a transport trial and decide how to evaluate it.','Councillor','Aline','Elena'],
    ['curtain',6,'The final rehearsal','Help an actor suggest that the bird’s journey might continue.','Actor','Noé','Emilio']
];

const levels = ['','A1','A2','B1','B2','C1','C2'];
export function residentsAt(lang, stop) {
    return residents.map(([id,place,title,goal,role,fr,es],index)=>{
        const task = id==='bakery' && lang==='fr' ? 'Order a baguette and decide whether to add pastries.' :
            id==='train_station' ? (lang==='fr' ? 'Choose a departure and get a train ticket to Lyon.' :
                'Choose a departure and get a bus ticket to Puebla.') : goal;
        return {id,index,place,role,name:lang==='fr'?fr:es,title,goal:task,level:levels[place]};
    }).filter(person=>!stop||stop===person.place);
}
