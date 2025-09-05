const btnEL = document.getElementById('btn-El')

const inpEL = document.getElementById("inp-El")

const lengthResult = document.getElementById("lngt")

const volumeResult = document.getElementById("vol")

const massResult = document.getElementById("mass")

btnEL.addEventListener("click", function(){
    length()
    volume()
    mass()
})

function length() {
    let metric = Number(inpEL.value)
    let standardFeet = 3.281
    let meter = Math.floor((metric / standardFeet)*100)/100
    let feet = Math.floor((metric * standardFeet)*100)/100
    
    let footConv1
    let footConv2
    let meterConv1
    let meterConv2

    if ( feet === 1 ) {
        footConv1 = 'foot'
    } else if ( feet < 1 ) {
        footConv1 = 'foot'
    } else {
        footConv1 = 'feet'
    }

    if ( metric === 1 ) {
        footConv2 = 'foot'
    } else if ( metric < 1 ) {
        footConv2 = 'foot'
    } else {
        footConv2 = 'feet'
    }

    if ( metric === 1) {
        meterConv1 = 'meter'
    } else if ( metric < 1) {
        meterConv1 = 'meter'
    } else {
        meterConv1 = 'meters'
    }

    if ( meter === 1) {
        meterConv2 = 'meter'
    } else if ( meter < 1) {
        meterConv2 = 'meter'
    } else {
        meterConv2 = 'meters'
    }


    lengthResult.textContent = `${metric} ${meterConv1} = ${feet} ${footConv1} |` + ` ${metric} ${footConv2} = ${meter} ${meterConv2}` 
    
}

function volume() {
    let metric1 = Number(inpEL.value)
    let standardVolume = 0.264
    let liter = Math.floor((metric1 / standardVolume)*100)/100
    let gallon = Math.floor((metric1 * standardVolume)*100)/100
    
    let literConv1
    let literConv2
    let gallonConv1
    let gallonConv2

    if ( metric1 === 1 ) {
        literConv1 = 'liter'
    } else if ( metric1 < 1 ) {
        literConv1 = 'liter'
    } else {
        literConv1 = 'liters'
    }

    if ( gallon === 1 ) {
        gallonConv1 = 'gallon'
    } else if ( gallon < 1 ) {
        gallonConv1 = 'gallon'
    } else {
        gallonConv1 = 'gallons'
    }

    if ( metric1 === 1) {
        gallonConv2 = 'gallon'
    } else if ( metric1 < 1) {
        gallonConv2 = 'gallon'
    } else {
        gallonConv2 = 'gallons'
    }

    if ( liter === 1) {
        literConv2 = 'liter'
    } else if ( liter < 1) {
        literConv2 = 'liter'
    } else {
        literConv2 = 'liters'
    }


    volumeResult.textContent = `${metric1} ${literConv1} = ${gallon} ${gallonConv1} |` + ` ${metric1} ${gallonConv2} = ${liter} ${literConv2}` 
    
}

function mass() {
    let metric2 = Number(inpEL.value)
    let standardMass = 2.204
    let kilogram = Math.floor((metric2 / standardMass)*100)/100
    let pound = Math.floor((metric2 * standardMass)*100)/100
    
    let kiloConv1
    let kiloConv2
    let poundConv1
    let poundConv2

    if ( metric2 === 1 ) {
        kiloConv1 = 'kilogram'
    } else if ( metric2 < 1 ) {
        kiloConv1 = 'kilogram'
    } else {
        kiloConv1 = 'kilograms'
    }

    if ( pound === 1 ) {
        poundConv1 = 'pound'
    } else if ( pound < 1 ) {
        poundConv1 = 'pound'
    } else {
        poundConv1 = 'pounds'
    }

    if ( metric2 === 1) {
        poundConv2 = 'pound'
    } else if ( metric2 < 1) {
        poundConv2 = 'pound'
    } else {
        poundConv2 = 'pounds'
    }

    if ( kilogram === 1) {
        kiloConv2 = 'kilogram'
    } else if ( kilogram < 1) {
        kiloConv2 = 'kilogram'
    } else {
        kiloConv2 = 'kilograms'
    }


    massResult.textContent = `${metric2} ${kiloConv1} = ${pound} ${poundConv1} |` + ` ${metric2} ${poundConv2} = ${kilogram} ${kiloConv2}` 
    
}