


const data = {
      musicalNotes: [
        ['A','A\u266F','B','C','C\u266F','D','D\u266F','E','F','F\u266F','G','G\u266F'],
        ['A','B\u266D','B','C','D\u266D','D','E\u266D','E','F','G\u266D','G','A\u266D'],
      ],
      musicScales: [ 
        {'name':'Major / Ionian','scale':[0,2,4,5,7,9,11]},
        {'name':'Minor / Aeolian','scale':[0,2,3,5,7,8,10]},
        {'name':'Dorian','scale':[0,2,3,5,7,9,10]},
        {'name':'Phrygian','scale':[0,1,3,5,7,8,10]},
        {'name':'Lydian','scale':[0,2,4,6,7,9,11]},
        {'name':'Mixolydian','scale':[0,2,4,5,7,9,10]},
        {'name':'Locrian','scale':[0,1,3,5,6,8,10]},
        {'name':'Minor Pentatonic','scale':[0,3,5,7,10]},
        {'name':'Major Pentatonic','scale':[0,2,4,7,9]},
        {'name':'Minor Blues','scale':[0,3,5,6,7,10]},
        {'name':'Harmonic Minor','scale':[0,2,3,5,7,8,11]},
        {'name':'Melodic Minor','scale':[0,2,3,5,7,9,11]},
        {'name':'Diminished / 8-Tone','scale':[0,2,3,5,6,8,11]},
        {'name':'Persian','scale':[0,1,4,5,6,8,10]},
        {'name':'Hirajoshi','scale':[0,2,3,7,8]},
        {'name':'Kumoi','scale':[0,2,3,7,9]},
        {'name':'Chinese','scale':[0,4,6,7,11]},
        {'name':'Egyptian','scale':[0,2,5,7,10]},
        {'name':'Hungarian Gypsy','scale':[0,1,4,7,9]},
        {'name':'Romanian','scale':[0,2,3,6,7,9,10]},
        {'name':'Neopolitan Minor','scale':[0,1,3,5,7,8,11]},
        {'name':'Neopolitan Major','scale':[0,1,4,6,7,8,10]},
        {'name':'Prometheus','scale':[0,2,4,6,10]},
        {'name':'Ritusen','scale':[0,2,5,7,9]}
      ],
      scaleIntervals: [
        {'name':'Tonic','secName':'Octave','intClass':['tonic','octave']},
        {'name':'Minor Second','secName':'Minor Ninth','intClass':['minSec','minNin']},
        {'name':'Major Second','secName':'Major Ninth','intClass':['majSec','majNin']},
        {'name':'Minor Third','secName':'Minor Tenth','intClass':['minThird','minTen']},
        {'name':'Major Third','secName':'Major Tenth','intClass':['majThird','majTen']},
        {'name':'Perfect Fourth','secName':'Perfect 11th','intClass':['perFour','perEle']},
        {'name':'Augmented Fourth','secName':'Augmented 11th','intClass':['augFour','augEle']},
        {'name':'Perfect Fifth','secName':'Perfect 12th','intClass':['perFif','perTwe']},
        {'name':'Minor Sixth','secName':'Minor 13th','intClass':['minSix','minPBS']},  // ...PBS. Channel 13. Viewers Like You. 
        {'name':'Major Sixth','secName':'Major 13th','intClass':['majSix','majPBS']},
        {'name':'Minor Seventh','secName':'Minor 14th','intClass':['minSev','minFTeen']},
        {'name':'Major Seventh','secName':'Major 14th','intClass':['majSev','majFTeen']}  
      ],
      strings: [ // stringVal = starting value note 
        {'name': 'stringTopE','stringVal':7}, //    E
        {'name': 'stringB','stringVal':2}, //       B
        {'name': 'stringG','stringVal':10}, //      G
        {'name': 'stringD','stringVal':5}, //       D
        {'name': 'stringA','stringVal':0}, //       A
        {'name': 'stringBottomE','stringVal':7}, // E
      ],
      altTunings: [ 
        {'name':'Standard','forumla':[7,2,10,5,0,7]},
        {'name':'D Tuning','forumla':[5,0,8,3,11,5]},
        {'name':'C Tuning','forumla':[3,10,6,1,8,3]},
        {'name':'B Tuning','forumla':[2,11,5,0,7,2]},
        {'name':'Full Step Down','forumla':[5,0,8,3,10,5]},
        {'name':'Minor Third','forumla':[6,3,0,9,6,3]},
        {'name':'All Fourths','forumla':[7,3,8,5,0,8]},
        {'name':'Major Sixth','forumla':[0,3,6,9,0,3]},
        {'name':'Open A','forumla':[7,0,7,4,0,7]},
        {'name':'Open B','forumla':[6,2,9,2,9,2]},
        {'name':'Open C','forumla':[7,3,10,3,10,3]},
        {'name':'Open D','forumla':[5,0,9,5,0,5]},
        {'name':'DADDAD','forumla':[5,0,5,5,0,5]},
        {'name':'Cello/Standard','forumla':[7,2,0,5,11,7]},
        {'name':'Hot Type','forumla':[5,0,9,7,2,0]},
        {'name':'Augmented Fourths','forumla':[9,3,9,3,9,3]}
      ]
}

export default data