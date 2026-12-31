// Blog articles. Each body item is a paragraph, or { h: heading }, { code: text }, { list: [...] }.
// Drafted as a starting point: read each one, change it to sound like you, and add your own examples.

export const posts = [
  {
    slug: 'sea-and-air-freight-for-developers', cover: 'freight',
    title: 'Sea and air freight, explained for developers',
    intro: 'The handful of logistics words that make freight software easier to read.',
    body: [
      'Freight software looks complicated until you know the vocabulary. Most of the tables and screens come down to a few ideas.',
      { h: 'Full or shared container' },
      'In sea freight, FCL means full container load: one shipper uses the whole container. LCL means less than container load: several shippers share it. That one difference changes the data model, because an LCL container has many shipments inside it.',
      { h: 'Two different documents' },
      'Sea freight travels with a bill of lading. Air freight travels with an air waybill. They look alike on screen, but a bill of lading can act as a document of title, while an air waybill cannot. Keep them as separate types in your code.',
      { h: 'Chargeable weight' },
      'Carriers charge for space as well as weight. In air freight, a common rule divides the volume in cubic centimetres by 6,000 and compares the result with the actual weight. The larger number is billed.',
      { code: 'double volumetric = length * width * height / 6000.0; // cm\ndouble chargeable = Math.max(actualKg, volumetric);' },
      'The divisor can vary by carrier, so store it as a setting and never as a fixed number.',
    ],
  },
  {
    slug: 'work-through-a-ticket', cover: 'ticket',
    title: 'A simple way to work through a support ticket',
    intro: 'Five steps that turn a vague report into a fix that lasts.',
    body: [
      'A ticket usually describes a symptom. The job is to get from the symptom to the cause without guessing.',
      { list: [
        'Repeat it. Follow the same steps with the same data. If you cannot repeat it, ask for the record number and the time it happened.',
        'Narrow it. Is the problem in the browser, the API or the data? The network tab and one database query answer most of that.',
        'Find the cause. Read the first error in the log, not the last. Later errors are often side effects.',
        'Fix the cause. Correcting one bad row helps today. Stopping bad rows from being saved helps every day after.',
        'Write it down. One line on the cause and one on the fix saves the next person an afternoon.',
      ] },
      { h: 'Talking to the customer' },
      'Say what you understood, what you are checking, and when you will write again. A short update with no answer yet is better than silence.',
    ],
  },
  {
    slug: 'request-through-spring-boot', cover: 'route',
    title: 'How a request travels through Spring Boot',
    intro: 'Follow one GET request from the browser to PostgreSQL and back.',
    body: [
      'When someone opens an order page, the browser calls something like GET /api/orders/42. Here is where that request goes.',
      { h: 'The front door' },
      'Every request first reaches the DispatcherServlet. It looks at the path and the method, then finds the controller method that matches.',
      { code: '@GetMapping("/api/orders/{id}")\npublic OrderDto find(@PathVariable Long id) {\n  return orderService.find(id);\n}' },
      { h: 'Controller, service, repository' },
      'The controller deals with HTTP and nothing else. The service holds the business rules. The repository talks to the database. When each layer keeps to its own job, you always know which file to open.',
      { h: 'The way back' },
      'The repository returns an entity, and the service turns it into a DTO with only the fields the page needs. Spring then uses Jackson to write that object as JSON.',
      'If something breaks, walk the same path in order. The first layer with the wrong value is where the bug is.',
    ],
  },
  {
    slug: 'api-errors-in-one-place', cover: 'error',
    title: 'Handle every API error in one place',
    intro: 'Remove the repeated try and catch blocks from your controllers.',
    body: [
      'If each controller catches its own exceptions, each one ends up answering differently. The front end then has to handle every version.',
      'Spring Boot lets you move all of it into one class.',
      { code: '@RestControllerAdvice\npublic class ApiErrors {\n\n  @ExceptionHandler(OrderNotFoundException.class)\n  ProblemDetail notFound(OrderNotFoundException e) {\n    return ProblemDetail.forStatusAndDetail(\n        HttpStatus.NOT_FOUND, e.getMessage());\n  }\n}' },
      'ProblemDetail arrived with Spring Boot 3. It gives every error the same shape: a status, a title and a detail.',
      { h: 'What to send back' },
      { list: [
        '400 when the request itself is wrong, with the field that failed',
        '404 when the record does not exist',
        '409 when the change clashes with existing data',
        '500 for everything unexpected, with a general message',
      ] },
      'Log the full stack trace on the server and keep it out of the response. The user needs to know what to do next, not which line failed.',
    ],
  },
  {
    slug: 'find-a-slow-query', cover: 'query',
    title: 'Find out why a PostgreSQL query is slow',
    intro: 'Read the plan first, then decide on an index.',
    body: [
      'Before adding an index, ask PostgreSQL what it is doing.',
      { code: 'explain analyze\nselect * from shipments\nwhere customer_id = 42\norder by created_at desc\nlimit 20;' },
      'Remember that EXPLAIN ANALYZE really runs the query, so be careful with updates and deletes.',
      { h: 'What to look for' },
      'A sequential scan on a large table, where only a few rows come back, usually means an index is missing. Also compare the estimated rows with the actual rows. A big gap suggests the statistics are old, and running ANALYZE on the table may help.',
      { h: 'An index that fits' },
      { code: 'create index shipments_customer_created\n  on shipments (customer_id, created_at desc);' },
      'This index matches both the filter and the sort, so PostgreSQL can read 20 rows and stop. Run the plan again to confirm. Every index also makes writes a little slower, so keep only the ones that earn their place.',
    ],
  },
  {
    slug: 'when-to-split-a-service', cover: 'services',
    title: 'When is a microservice worth it?',
    intro: 'Good reasons to split an app, and good reasons to wait.',
    body: [
      'Microservices solve real problems, and they bring new ones. A method call becomes a network call, and a network call can be slow or fail.',
      { h: 'Good reasons to split' },
      { list: [
        'One part needs to be released far more often than the rest',
        'One part has much heavier traffic and needs to scale alone',
        'Separate teams keep blocking each other in the same code',
      ] },
      { h: 'Good reasons to wait' },
      'If the app is small, or the boundaries are still moving, keep it as one. Clear packages inside one Spring Boot app are much easier to change than an API between two.',
      { h: 'If you do split' },
      'Give each service its own data. Two services sharing the same tables still have to change together, which removes most of the benefit. Set timeouts on every call, and decide early what the user sees when one service is down.',
    ],
  },
]

const words = (b) => (typeof b === 'string' ? b : b.h ?? b.code ?? b.list.join(' ')).split(/\s+/).length
export const minutes = (post) => Math.max(1, Math.round(post.body.reduce((n, b) => n + words(b), 0) / 200))
