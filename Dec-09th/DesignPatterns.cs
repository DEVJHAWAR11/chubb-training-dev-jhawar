using System;
using System.Collections.Generic;

// 1. Singleton: only one instance of the app settings
sealed class AppSettings
{
    private static readonly AppSettings _instance = new AppSettings();
    public static AppSettings Instance => _instance;

    public string CompanyName { get; } = "SecureLife Insurance";

    private AppSettings() { }
}

// 2. Factory: create the right policy type from a string
interface IPolicy
{
    string Describe();
}

class HealthPolicy : IPolicy
{
    public string Describe() => "Health policy: covers hospital bills";
}

class MotorPolicy : IPolicy
{
    public string Describe() => "Motor policy: covers vehicle damage";
}

class HomePolicy : IPolicy
{
    public string Describe() => "Home policy: covers the house and contents";
}

static class PolicyFactory
{
    public static IPolicy Create(string type) => type switch
    {
        "health" => new HealthPolicy(),
        "motor" => new MotorPolicy(),
        "home" => new HomePolicy(),
        _ => throw new ArgumentException($"Unknown policy type: {type}")
    };
}

// 3. Strategy: swap the premium rule at runtime
interface IPremiumStrategy
{
    decimal Calculate(decimal coverage);
}

class StandardRate : IPremiumStrategy
{
    public decimal Calculate(decimal coverage) => coverage * 0.02m;
}

class SeniorRate : IPremiumStrategy
{
    public decimal Calculate(decimal coverage) => coverage * 0.035m;
}

// 4. Observer: notify subscribers when a claim status changes
class Claim
{
    private readonly List<Action<string>> _subscribers = new List<Action<string>>();
    public int Id { get; }

    public Claim(int id)
    {
        Id = id;
    }

    public void Subscribe(Action<string> subscriber) => _subscribers.Add(subscriber);

    public void UpdateStatus(string status)
    {
        foreach (Action<string> subscriber in _subscribers)
            subscriber($"Claim {Id} is now {status}");
    }
}

class Program
{
    static void Main()
    {
        Console.WriteLine("1. Singleton");
        Console.WriteLine(AppSettings.Instance.CompanyName);
        Console.WriteLine($"Same instance: {ReferenceEquals(AppSettings.Instance, AppSettings.Instance)}");

        Console.WriteLine("\n2. Factory");
        foreach (string type in new[] { "health", "motor", "home" })
            Console.WriteLine(PolicyFactory.Create(type).Describe());

        Console.WriteLine("\n3. Strategy");
        IPremiumStrategy strategy = new StandardRate();
        Console.WriteLine($"Standard premium: {strategy.Calculate(500000m)}");
        strategy = new SeniorRate();
        Console.WriteLine($"Senior premium: {strategy.Calculate(500000m)}");

        Console.WriteLine("\n4. Observer");
        var claim = new Claim(42);
        claim.Subscribe(message => Console.WriteLine($"Email to customer: {message}"));
        claim.Subscribe(message => Console.WriteLine($"Log entry: {message}"));
        claim.UpdateStatus("Approved");
    }
}
