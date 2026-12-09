using System;
using System.Collections.Generic;

// S - Single Responsibility: each class has one job
class Policy
{
    public string Number { get; set; } = "";
    public decimal Premium { get; set; }
}

class PolicyPrinter
{
    public void Print(Policy policy) =>
        Console.WriteLine($"Policy {policy.Number}: premium {policy.Premium}");
}

// O - Open/Closed: add new discounts without changing the calculator
interface IDiscount
{
    decimal Apply(decimal premium);
}

class NoClaimDiscount : IDiscount
{
    public decimal Apply(decimal premium) => premium * 0.90m;
}

class LoyaltyDiscount : IDiscount
{
    public decimal Apply(decimal premium) => premium - 500m;
}

class PremiumCalculator
{
    public decimal Calculate(decimal basePremium, List<IDiscount> discounts)
    {
        decimal result = basePremium;
        foreach (IDiscount discount in discounts)
            result = discount.Apply(result);
        return result;
    }
}

// L - Liskov Substitution: any Notifier can replace another
abstract class Notifier
{
    public abstract void Send(string message);
}

class EmailNotifier : Notifier
{
    public override void Send(string message) => Console.WriteLine($"Email: {message}");
}

class SmsNotifier : Notifier
{
    public override void Send(string message) => Console.WriteLine($"SMS: {message}");
}

// I - Interface Segregation: small interfaces, classes pick what they need
interface IReadClaims
{
    void ViewClaim(int id);
}

interface IApproveClaims
{
    void Approve(int id);
}

class SupportAgent : IReadClaims
{
    public void ViewClaim(int id) => Console.WriteLine($"Agent viewed claim {id}");
}

class ClaimsManager : IReadClaims, IApproveClaims
{
    public void ViewClaim(int id) => Console.WriteLine($"Manager viewed claim {id}");
    public void Approve(int id) => Console.WriteLine($"Manager approved claim {id}");
}

// D - Dependency Inversion: depend on an interface, not a concrete class
interface IPolicyRepository
{
    Policy Find(string number);
}

class InMemoryPolicyRepository : IPolicyRepository
{
    public Policy Find(string number) => new Policy { Number = number, Premium = 12000m };
}

class PolicyService
{
    private readonly IPolicyRepository _repository;

    public PolicyService(IPolicyRepository repository)
    {
        _repository = repository;
    }

    public Policy Get(string number) => _repository.Find(number);
}

class Program
{
    static void Main()
    {
        Console.WriteLine("S - Single Responsibility");
        new PolicyPrinter().Print(new Policy { Number = "P-101", Premium = 15000m });

        Console.WriteLine("\nO - Open/Closed");
        var discounts = new List<IDiscount> { new NoClaimDiscount(), new LoyaltyDiscount() };
        Console.WriteLine($"Final premium: {new PremiumCalculator().Calculate(15000m, discounts)}");

        Console.WriteLine("\nL - Liskov Substitution");
        foreach (Notifier notifier in new Notifier[] { new EmailNotifier(), new SmsNotifier() })
            notifier.Send("Your policy is renewed");

        Console.WriteLine("\nI - Interface Segregation");
        new SupportAgent().ViewClaim(7);
        var manager = new ClaimsManager();
        manager.ViewClaim(7);
        manager.Approve(7);

        Console.WriteLine("\nD - Dependency Inversion");
        var service = new PolicyService(new InMemoryPolicyRepository());
        Policy policy = service.Get("P-202");
        Console.WriteLine($"Found {policy.Number} with premium {policy.Premium}");
    }
}
