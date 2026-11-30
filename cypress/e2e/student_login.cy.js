
describe('Student Login Module - TU01 and TU02', () => {

  beforeEach(() => {
    cy.visit('/?i=2');
  });

  // ==========================================
  // TU01: STUDENT LOGIN MOBILE NUMBER
  // ==========================================

  // Valid mobile number
  it('TU01: accepts a valid student mobile number', () => {
    cy.get('input[name="phone"]')
      .type('0113777123')
      .should('have.value', '0113777123');
  });

  // Invalid mobile numbers
  const invalidMobileNumbers = ['ABCD', '!@#$', '987'];

  invalidMobileNumbers.forEach((mobile) => {

    it(`TU01: displays an error for invalid mobile number: ${mobile}`, () => {

      cy.get('input[name="phone"]').type(mobile);

      cy.get('button[name="login"]').click();

      cy.get('body').should(($body) => {
        const error = $body.find('.error:visible');
        const phone = $body.find('input[name="phone"]')[0];

        const hasApplicationError = error.length > 0;
        const hasBrowserValidation = phone && !phone.checkValidity();

        expect(
          hasApplicationError || hasBrowserValidation,
          'invalid mobile number should trigger validation'
        ).to.equal(true);
      });

    });

  });

  // Empty mobile number
  it('TU01: prevents submission with an empty mobile number', () => {

    cy.get('button[name="login"]').click();

    cy.get('input[name="phone"]').should(($field) => {
      expect($field[0].checkValidity()).to.equal(false);
    });

  });


  // ==========================================
  // TU02: STUDENT LOGIN PASSWORD
  // ==========================================

  // Valid password
  it('TU02: accepts a valid student password', () => {

    cy.get('input[name="password"]')
      .type('Qwerty@30896')
      .should('have.value', 'Qwerty@30896');

  });

  // Empty password
  it('TU02: prevents submission with an empty password', () => {

    cy.get('input[name="phone"]').type('0113777123');

    cy.get('button[name="login"]').click();

    cy.get('input[name="password"]').should(($field) => {
      expect($field[0].checkValidity()).to.equal(false);
    });

  });

});
