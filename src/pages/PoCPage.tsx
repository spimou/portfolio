import { Flex, Heading, Image, Link, Text, Button, Accordion, Span, List, Stack } from '@chakra-ui/react'
import PageSection from '../components/PageSection'
import PageArticle from '../components/PageArticle'
import { Link as RouterLink } from 'react-router'
import { IoDocument } from "react-icons/io5";


 const EX_URL = `${import.meta.env.BASE_URL}assets/Excavation_Inspector_Brief_Spiros_Mousouris.pdf`
 const CA_URL = `${import.meta.env.BASE_URL}assets/Cargo_Platform_Brief_Spiros_Mousouris.pdf`

function PoCPage() {
  return (
    <Flex direction="column">
      <PageSection>

        <PageArticle gap="4">
          <Heading as="h1">// Excavation Inspector</Heading>
          <Flex direction={{ base: 'column', sm: 'row' }} gap="4" align="flex-start">
          <Image
            src={`${import.meta.env.BASE_URL}assets/excavationPreview.png`}
            alt="Excavation Inspector preview"
            width={{ base: '100%',  sm: '40%' }}
            flexShrink={0}
          />
          <Text as="div" className='prototypeDescr' flex="1" display="flex" flexDirection="column" gap="3" >
          <Text as='div' gap='2'  >
            Many GIS applications, including those for archaeological excavations,
            face the issue of <Text as="i" color="brand.secondary">overlapping polygons</Text>, where their shapes, order and positions are
            <Text as="i" color="brand.secondary"> difficult to identify</Text>.
            </Text>
            <Text as='div' gap='2' >
            I address this by <Text as="i" color="brand.secondary">extruding the selected polygons</Text>, allowing them to examine each polygon's shape,
            position and additional information.
            </Text> 
          <Text> 
            <Text as='span' color="brand.secondary"> ( TLDR </Text>: Click on yellow polygons and then click Extrude )
          </Text>
          </Text>
          </Flex>

          <Flex direction="row" justify="flex-end" gap="4" wrap="wrap">

                  <Button asChild bg="brand.accent" color="brand.background" _hover={{ bg: 'brand.secondary' }}>
                    <a href={EX_URL} target="_blank" rel="noreferrer">
                      <IoDocument  aria-hidden />
                      Download Brief
                    </a>
                  </Button>

            <Button
              bg="brand.accent"
              color="brand.background"
              _hover={{ bg: 'brand.secondary' }}
            >
              <RouterLink to="/excavation">Explore the Prototype →</RouterLink>
            </Button>
          </Flex>

    <Accordion.Root collapsible > 
        <Accordion.Item value='excavationBrief'>
          <Accordion.ItemTrigger>
            <Span flex="1" bg={'brand.elevated'} padding={'3px'} color={'brand.secondary'} cursor={'pointer'} textAlign={'right'}>Brief</Span>
            <Accordion.ItemIndicator />
          </Accordion.ItemTrigger>
          <Accordion.ItemContent>
            <Accordion.ItemBody>

<Stack gap="2" fontSize="md">
<Heading as="h3" fontSize="lg" mt="2">Excavation Inspector: Prototype Brief</Heading>
<Text>Seeing what lies beneath overlapping map shapes</Text>
<Heading as="h3" fontSize="lg" mt="2">The problem</Heading>
<Text>Apps with geographic data, struggle with overlapping polygons: on a flat map, it is hard to tell what is there, how big each shape is and which sits above which. Archaeological excavations are a good example: features found at different depths can cover or contain one another.</Text>
<Heading as="h3" fontSize="lg" mt="2">The solution</Heading>
<Text>Lift the overlapping shapes off the map and stack them in 3D, a technique called extrusion.</Text>
<Heading as="h3" fontSize="lg" mt="2">How it works</Heading>
<List.Root as="ol" ps="5" gap="1">
  <List.Item>Click a spot on the map.</List.Item>
  <List.Item>See a list of everything recorded at that spot, ordered by depth.</List.Item>
  <List.Item>Press Extrude to raise those shapes into a stack.</List.Item>
</List.Root>
<Text>Each shape becomes easier to examine: its outline, size and order. The heights in the stack show order, not true depth.</Text>
<Heading as="h3" fontSize="lg" mt="2">Context is kept</Heading>
<Text>The shapes stay at their real location, over satellite imagery. Each remains linked to its archaeological record, such as its number, type and depth.</Text>
<Heading as="h3" fontSize="lg" mt="2">Room to grow</Heading>
<Text>Other familiar features can be built around this idea:</Text>
<List.Root ps="5" gap="1">
  <List.Item>Finding shapes: map clicks, search and filters</List.Item>
  <List.Item>Learning about them: pop-ups, side panels and image galleries</List.Item>
</List.Root>
<Heading as="h3" fontSize="lg" mt="2">Technology</Heading>
<List.Root ps="5" gap="1">
  <List.Item>Built-in 3D: Mapbox and MapLibre both support extrusion out of the box.</List.Item>
  <List.Item>Focused view: only the selected shapes are raised.</List.Item>
  <List.Item>Performance: both libraries use WebGL (graphics acceleration in the browser), which is well suited to drawing many shapes.</List.Item>
  <List.Item>Common tools: React, TypeScript, Zustand, MapLibre and Chakra UI.</List.Item>
</List.Root>
<Heading as="h3" fontSize="lg" mt="2">Cost</Heading>
<Text>The approach is simple and effective, which suits small teams with small budgets. Mapbox charges once usage passes its free allowance. MapLibre is free and open source. Hosting and background imagery may still carry costs.</Text>
<Heading as="h3" fontSize="lg" mt="2">Scaling up</Heading>
<Text>For large datasets, PostGIS (a map database) and GeoServer (a map server) can deliver the map layers, supporting the same functionality.</Text>
</Stack>
            </Accordion.ItemBody>
          </Accordion.ItemContent>
        </Accordion.Item> 
    </Accordion.Root>


        </PageArticle>

        <PageArticle gap="4">
          <Heading as="h1">// Cargo Platform</Heading>
          <Flex direction={{ base: 'column', md: 'row' }} gap="4" align="flex-start">
          <Image
            src={`${import.meta.env.BASE_URL}assets/cargoPreview.png`}
            alt="Cargo Platform preview"
            width={{ base: '100%', md: '30%' }}
            flexShrink={0}
          />
          <Text as="div" className='prototypeDescr' flex="1" display="flex" flexDirection="column" gap="3" >
          <Text  >
            Many logistics and cargo tracking platforms track shipments as a single unit.
            In reality, <Text as="i" color="brand.secondary">shipments can change composition</Text> throughout their journey:
            containers are loaded onto ships,
            trailers are left at ports, and pallets are unloaded and stored along a truck's route.
          </Text>
          <Text >
            I suggest a visual representation of this reality by <Text as="i" color="brand.secondary">separating a shipment from its individual parts</Text>,
            stops and route.
            The <Text as="i" color="brand.secondary">relationships</Text> between these parts remain <Text as="i" color="brand.secondary">visible at every stage</Text>,
            while each change is recorded as a new event,
            allowing <Text as="i" color="brand.secondary">alerts</Text> to be triggered when specific changes occur.
          </Text>
                    <Text> 
            <Text as='span' color="brand.secondary"> ( TLDR </Text>: Shipment changes parts in every stop )
          </Text> 
          <Text alignSelf="flex-end">
            <small>Opens Figma Prototype in new tab. For desktop only</small>
          </Text>
          </Text>
          </Flex>

          <Flex direction="row" justify="flex-end" gap="4" wrap="wrap">
                  <Button asChild bg="brand.accent" color="brand.background" _hover={{ bg: 'brand.secondary' }}>
                    <a href={CA_URL} target="_blank" rel="noreferrer">
                      <IoDocument  aria-hidden />
                      Download Brief
                    </a>
                  </Button>
            <Button
              bg="brand.accent"
              color="brand.background"
              _hover={{ bg: 'brand.secondary' }}
            >
              <Link href="https://www.figma.com/proto/qOploGmM5zC3ufnhEQPOQL/cargo-platform?node-id=55311-782&p=f&t=sEtO2bEo6AlVTGt7-1&scaling=contain&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=55311%3A782"
                target="_blank"
                rel="noreferrer">Explore the Prototype →</Link>
            </Button>
          </Flex>

              <Accordion.Root collapsible > 
        <Accordion.Item value='cargoBrief'>
          <Accordion.ItemTrigger>
            <Span flex="1" bg={'brand.elevated'} padding={'3px'} color={'brand.secondary'} cursor={'pointer'} textAlign={'right'}>Brief</Span>
            <Accordion.ItemIndicator />
          </Accordion.ItemTrigger>
          <Accordion.ItemContent>
            <Accordion.ItemBody>

<Stack gap="2" fontSize="md">
<Heading as="h3" fontSize="lg" mt="2">Cargo Platform: Prototype Brief</Heading>
<Text>Shipment Parts Tracking: A visualization exercise</Text>
<Heading as="h3" fontSize="lg" mt="2">The problem</Heading>
<Text>Many logistics and cargo tracking platforms track a shipment as a single unit. In reality, a shipment can change composition along the way: containers are loaded onto ships, trailers are left at ports, and pallets are unloaded and stored along a truck's route.</Text>
<Heading as="h3" fontSize="lg" mt="2">The solution</Heading>
<Text>Separate a shipment from its parts, its stops and its route, while the relationships between them stay visible at every stage.</Text>
<Heading as="h3" fontSize="lg" mt="2">How it works</Heading>
<List.Root as="ol" ps="5" gap="1">
  <List.Item>Define the shipment. It starts as a set of objects (trucks, trailers, pallets) and the relationships between them.</List.Item>
  <List.Item>Plan the changes. What should change is set in advance for each stop of the journey.</List.Item>
  <List.Item>Set the alerts. For each alert, choose what triggers it and who is notified.</List.Item>
  <List.Item>Follow it live. If what happens differs from the plan, an alert is set off.</List.Item>
</List.Root>
<Text>Example: a trailer is planned to be left at a port. If it leaves with the truck, the chosen people are alerted.</Text>
<Heading as="h3" fontSize="lg" mt="2">Reusable routes</Heading>
<Text>Routes are saved and reused across shipments. This allows:</Text>
<List.Root ps="5" gap="1">
  <List.Item>Geofencing: virtual boundaries around places, which can trigger alerts when crossed.</List.Item>
  <List.Item>Finding bottlenecks: data collected over many journeys, such as repeated weather alerts or traffic, can later help improve a route.</List.Item>
</List.Root>
<Heading as="h3" fontSize="lg" mt="2">Related tools</Heading>
<Text>Parts of this idea already exist in the industry:</Text>
<List.Root ps="5" gap="1">
  <List.Item>Real-time alerting: Confluent (built on Apache Kafka) can filter streams of events and raise alerts. In logistics, FourKites offers custom geofence alerts.</List.Item>
  <List.Item>Relationships between objects: FourKites links orders, shipments and assets, and the GS1 EPCIS standard records which items are packed onto or removed from a pallet or container.</List.Item>
</List.Root>
<Heading as="h3" fontSize="lg" mt="2">Scope</Heading>
<Text>This is an exercise, not a finished product, and I don't claim to be a logistics expert. The prototype shows a way of thinking about the problem.</Text>
</Stack>

            </Accordion.ItemBody>
          </Accordion.ItemContent>
        </Accordion.Item> 
    </Accordion.Root>

        </PageArticle>

      </PageSection>
    </Flex>
  )
}

export default PoCPage
